#!/usr/bin/env node
// Installs this design system into a product that uses React, Tailwind CSS 4, and shadcn/ui.
// Usage: node scripts/install.mjs <product folder> [--dry-run] [--yes]
//   --dry-run  shows what would happen, and stops
//   --yes      accepts the preselected choices, without the extract of the brief and the workflow
// Exit codes: 0 done, 1 refused or failed. Nothing is changed before the last question.
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, readdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, relative, resolve } from "node:path"
import { createInterface } from "node:readline"
import { fileURLToPath } from "node:url"
import postcss from "postcss"
import { extractFacts, overviewExtract, untouchedHash } from "./extract.mjs"

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const FOUNDATIONS = ["color", "typography", "spacing", "radius", "border", "grid", "elevation"]
const START = "<!-- design-system:start -->"
const END = "<!-- design-system:end -->"
const CHECK_PACKAGES = ["@babel/parser", "postcss", "postcss-value-parser"]
// What an install adds outside the folders of the product, always with forward slashes.
const FOLDER = "design-system"

class Refused extends Error {}

const read = (path) => readFileSync(join(HERE, path), "utf8")
const readJson = (path) => JSON.parse(read(path))
const json = (value) => `${JSON.stringify(value, null, 2)}\n`
const fileHash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16)
const posix = (path) => path.replaceAll("\\", "/")

// npm passes its own settings to scripts, which would confuse the npm that shadcn/ui's tool starts.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.toLowerCase().startsWith("npm_")))
const shadcn = (args, options = {}) =>
  execFileSync(process.execPath, [toolPath("shadcn"), ...args], { encoding: "utf8", env, ...options })

/** The copy of shadcn/ui's tool that is installed here. */
function toolPath(name) {
  for (let folder = HERE; ; folder = dirname(folder)) {
    const file = join(folder, "node_modules", name, "package.json")
    if (existsSync(file)) {
      const { bin } = JSON.parse(readFileSync(file, "utf8"))
      return join(dirname(file), typeof bin === "string" ? bin : bin[name])
    }
    if (dirname(folder) === folder) throw new Refused("Run npm install in the design system first.")
  }
}

// ---------- questions ----------

function questions() {
  const lines = createInterface({ input: process.stdin })[Symbol.asyncIterator]()
  return async (text) => {
    process.stdout.write(`${text} `)
    const { value, done } = await lines.next()
    if (done) throw new Refused("\nThe install was stopped. Nothing was changed.")
    if (!process.stdin.isTTY) console.log(value)
    return value.trim()
  }
}
const isYes = (answer) => /^y(es)?$/i.test(answer)
const words = (answer) => answer.toLowerCase().split(/[\s,]+/).filter(Boolean)

/** Asks for names from a list, until every name is known. */
async function askNames(ask, text, known) {
  for (;;) {
    const names = words(await ask(text))
    const wrong = names.filter((name) => !known.includes(name))
    if (!wrong.length) return new Set(names)
    console.log(`  Not in the list: ${wrong.join(", ")}`)
  }
}

// ---------- the product ----------

function readProduct(folder) {
  const root = resolve(folder)
  if (!existsSync(join(root, "package.json"))) throw new Refused(`${root} is not a project: it has no package.json.`)
  if (!existsSync(join(root, "components.json")))
    throw new Refused("shadcn/ui is not set up in this product. Run `npx shadcn@latest init` there, choose Base UI and the Nova style, and commit the result.")

  let changes
  try {
    changes = execFileSync("git", ["status", "--porcelain", "--", "."], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
  } catch {
    throw new Refused("The product is not in Git. The install needs Git, so that it can be undone.")
  }
  if (changes.trim()) throw new Refused("The product has changes that are not committed. Commit them first, so that the install can be undone.")

  const { project, config } = JSON.parse(shadcn(["info", "--json", "-c", root]))
  if (project?.tailwindVersion !== "v4") throw new Refused(`The product uses Tailwind CSS ${project?.tailwindVersion ?? "in an unknown version"}. This design system needs version 4.`)
  if (config?.base !== "base") throw new Refused("The product uses the Radix or React Aria version of shadcn/ui. This design system needs the Base UI version.")
  if (config.iconLibrary && config.iconLibrary !== "lucide") throw new Refused(`The product uses ${config.iconLibrary} icons. This design system uses Lucide icons.`)
  return { root, ui: config.resolvedPaths.ui, hooks: config.resolvedPaths.hooks, css: config.resolvedPaths.tailwindCss, aliases: config.aliases }
}

/** The product's own theme values: name to { light, dark }. Values in @theme count for both. */
function readTheme(cssFile) {
  const theme = new Map()
  postcss.parse(readFileSync(cssFile, "utf8")).walkDecls(/^--/, ({ prop, value, parent }) => {
    const inTheme = parent.type === "atrule" && parent.name === "theme"
    if (!inTheme && ![":root", ".dark"].includes(parent.selector)) return
    const entry = theme.get(prop) ?? {}
    if (parent.selector !== ".dark") entry.light = value
    if (parent.selector === ".dark" || inTheme) entry.dark = value
    theme.set(prop, entry)
  })
  for (const entry of theme.values()) entry.dark ??= entry.light
  return theme
}

// ---------- the plan ----------

/** What happens to each component file, and whether it is chosen at first. */
function planComponents(product, index, record) {
  const originals = readJson("registry/originals.json")
  const names = [...Object.keys(index.components), "use-mobile"]
  return names.map((name) => {
    const isHook = name === "use-mobile"
    const path = isHook ? join(product.hooks, "use-mobile.ts") : join(product.ui, `${name}.tsx`)
    const item = { name, path, isHook, file: posix(relative(product.root, path)) }
    if (!existsSync(path)) return { ...item, action: "add", chosen: record?.files[name]?.result !== "left out" }
    const source = readFileSync(path, "utf8")
    const last = record?.files[name]
    if (last?.hash === fileHash(source) && ["installed", "replaced"].includes(last.result)) return { ...item, action: "update", chosen: true }
    if (isHook ? /MOBILE_BREAKPOINT = \d+/.test(source) : originals[name] === untouchedHash(source))
      return { ...item, action: "replace", chosen: last?.result !== "left out" }
    return { ...item, action: "skip", chosen: false, why: last ? "edited since the last install" : "edited, or from another style or release" }
  })
}

/** Adds the components that the chosen ones need, if the product does not have them. */
function addNeeded(plan, index) {
  const byName = new Map(plan.map((item) => [item.name, item]))
  const visit = (name) => {
    for (const need of index.components[name]?.needs ?? []) {
      const item = byName.get(need)
      if (item.action === "add" && !item.chosen) {
        item.chosen = true
        console.log(`  ${need} is added too, because ${name} needs it.`)
        visit(need)
      }
    }
  }
  for (const item of plan) if (item.chosen) visit(item.name)
}

function showPlan(plan) {
  const list = (title, items) => {
    if (items.length) console.log(`\n${title} (${items.length}):\n  ${items.map((i) => (i.why ? `${i.name} (${i.why})` : i.name)).join(", ")}`)
  }
  list("Add", plan.filter((i) => i.action === "add" && i.chosen))
  list("Replace, because nobody has edited it", plan.filter((i) => i.action === "replace" && i.chosen))
  list("Update to the new version", plan.filter((i) => i.action === "update" && i.chosen))
  list("Leave as it is", plan.filter((i) => !i.chosen))
}

/** The new and the old value of each library token of a foundation, where they differ. */
function showTheme(tokens, theme) {
  console.log("\nTheme values. They change every screen that uses them.")
  for (const foundation of FOUNDATIONS) {
    const rows = tokens
      .filter((t) => t.foundation === foundation && t.source !== "This app")
      .flatMap((t) => {
        const old = theme.get(t.name)
        const modes = t.light === t.dark && old?.light === old?.dark ? [["", "light"]] : [[" (light)", "light"], [" (dark)", "dark"]]
        return modes.filter(([, mode]) => old?.[mode] !== t[mode]).map(([label, mode]) => `    ${t.name}${label}: ${old?.[mode] ?? "not set"} -> ${t[mode]}`)
      })
    console.log(`  ${foundation}: ${rows.length ? `${rows.length} values change` : "no change"}`)
    rows.forEach((row) => console.log(row))
  }
}

// ---------- the files ----------

/** `tokens.css` without the names of the declined foundations. */
function tokensCss(tokens, declined) {
  const foundation = new Map(tokens.map((t) => [t.name, t.foundation]))
  const css = postcss.parse(read("tokens/tokens.css"))
  css.walkDecls(/^--/, (declaration) => {
    const name = declaration.prop
    if (!declined.has(foundation.get(name))) return
    // Components need these two, so they fall back to what the product has.
    if (name === "--border-width") declaration.value = "1px"
    else if (name === "--brand-11" && declaration.parent.selector === ":root") declaration.value = "var(--primary)"
    else declaration.remove()
  })
  if (declined.has("grid")) css.walkAtRules("utility", (rule) => rule.remove())
  css.walkRules((rule) => {
    if (!rule.nodes.length) rule.remove()
  })
  return css.toString()
}

/** `tokens.json` for the product. A declined library name gets the value that the product has. */
function tokensJson(list, declined, theme) {
  const tokens = list.tokens.flatMap((token) => {
    if (!declined.has(token.foundation)) return [token]
    if (token.name === "--border-width") return [{ ...token, light: "1px", dark: "1px" }]
    if (token.name === "--brand-11") return [{ ...token, light: "var(--primary)", dark: "var(--primary)" }]
    const own = theme.get(token.name)
    return token.source === "This app" || !own ? [] : [{ ...token, light: own.light ?? own.dark, dark: own.dark }]
  })
  return json({ contrastWarnings: declined.has("color") ? [] : list.contrastWarnings, tokens })
}

function themeItem(tokens, declined) {
  const item = readJson("registry/theme.json")
  const foundation = new Map(tokens.map((t) => [t.name, t.foundation]))
  for (const values of Object.values(item.cssVars))
    for (const key of Object.keys(values)) if (declined.has(foundation.get(`--${key}`))) delete values[key]
  const { devDependencies } = readJson("package.json")
  item.devDependencies = CHECK_PACKAGES.map((name) => `${name}@${devDependencies[name]}`)
  return item
}

/** Adds each import once, at the start of the product's CSS, where CSS allows imports. */
function connectCss(product, declined) {
  const css = readFileSync(product.css, "utf8")
  const base = posix(relative(dirname(product.css), join(product.root, FOLDER)))
  const target = (file) => `${base.startsWith(".") ? "" : "./"}${base}/${file}`
  const wanted = [...(declined.has("typography") ? [] : ["fonts.css"]), "tokens.css"]
  const rest = css
    .split("\n")
    .filter((line) => !["fonts.css", "tokens.css"].some((file) => line.includes(`${target(file)}"`)))
    .join("\n")
  writeFileSync(product.css, `${wanted.map((file) => `@import "${target(file)}";`).join("\n")}\n${rest}`)
}

/** Replaces the marked section, or adds it at the end. Other text is never changed. */
function connectAgents(product, body) {
  const file = join(product.root, "AGENTS.md")
  const old = existsSync(file) ? readFileSync(file, "utf8") : ""
  const section = `${START}\n${body.trim()}\n${END}`
  const start = old.indexOf(START)
  const end = old.indexOf(END)
  if (start >= 0 && end > start) writeFileSync(file, old.slice(0, start) + section + old.slice(end + END.length))
  else writeFileSync(file, old.trim() ? `${old.trimEnd()}\n\n${section}\n` : `${section}\n`)

  const claude = join(product.root, "CLAUDE.md")
  const text = existsSync(claude) ? readFileSync(claude, "utf8") : ""
  if (!/^\s*@(?:\.\/)?AGENTS\.md\s*$/m.test(text)) writeFileSync(claude, text.trim() ? `${text.trimEnd()}\n\n@AGENTS.md\n` : "@AGENTS.md\n")
}

const MANAGERS = [
  { lock: "pnpm-lock.yaml", install: "corepack enable && pnpm install --frozen-lockfile" },
  { lock: "yarn.lock", install: "corepack enable && yarn install --immutable" },
  { lock: "bun.lock", install: "npx bun install --frozen-lockfile" },
]

// ---------- the install ----------

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes("--dry-run")
  const yes = args.includes("--yes")
  const unknown = args.find((a) => a.startsWith("--") && !["--dry-run", "--yes"].includes(a))
  const folders = args.filter((a) => !a.startsWith("--"))
  if (unknown || folders.length !== 1) throw new Refused("Usage: node scripts/install.mjs <product folder> [--dry-run] [--yes]")

  const product = readProduct(folders[0])
  const system = readJson("design-system.json")
  const index = readJson("registry/components.json")
  const list = readJson("tokens/tokens.json")
  const recordFile = join(product.root, FOLDER, "install.json")
  const record = existsSync(recordFile) ? JSON.parse(readFileSync(recordFile, "utf8")) : null
  const theme = readTheme(product.css)
  const extract = overviewExtract(system.config.brief.overview)

  console.log(`${system.name}, version ${system.version}, into ${product.root}`)
  if (record) console.log(`The product has version ${record.version} now.`)
  const plan = planComponents(product, index, record)
  let declined = new Set(record?.declined ?? [])
  let workflow = false
  let overview = false
  const workflowFile = join(product.root, ".github/workflows/design-check.yml")

  showPlan(plan)
  showTheme(list.tokens, theme)
  if (declined.size) console.log(`\nDeclined at the last install: ${[...declined].join(", ")}`)
  if (dryRun) return console.log("\nNothing was changed.")

  if (!yes) {
    const ask = questions()
    console.log("")
    const switchable = plan.filter((i) => i.action !== "skip").map((i) => i.name)
    const switched = await askNames(ask, "Components to switch between yes and no, or Enter for the list above:", switchable)
    for (const item of plan) if (switched.has(item.name)) item.chosen = !item.chosen
    const text = declined.size ? "Foundations to decline, `none`, or Enter to keep the last choice:" : `Foundations to decline (${FOUNDATIONS.join(", ")}), or Enter for none:`
    const answer = await askNames(ask, text, [...FOUNDATIONS, "none"])
    if (answer.size) declined = new Set([...answer].filter((name) => name !== "none"))
    if (extract) {
      console.log(`\n"${extract}"`)
      overview = isYes(await ask("Add this text about the product to its AGENTS.md? It may be confidential. (y/N)"))
    }
    if (!existsSync(workflowFile)) workflow = isYes(await ask("Run the design system check on every GitHub pull request? (y/N)"))
    addNeeded(plan, index)
    showPlan(plan)
    if (!isYes(await ask("\nInstall now? (y/N)"))) return console.log("Nothing was changed.")
  } else addNeeded(plan, index)

  let step = "reading the components"
  try {
    install()
  } catch (error) {
    console.error(`\nThe install failed while ${step}.\n${error.stderr || error.stdout || error.message}`)
    console.error(`\nTo undo it, run this in ${product.root}:\n  git restore --staged --worktree . && git clean -fd`)
    process.exitCode = 1
    return
  }

  function install() {
    const write = (path, text) => {
      const file = join(product.root, FOLDER, path)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, text)
    }

    step = "shadcn/ui's tool added the components and theme values"
    const temporary = mkdtempSync(join(tmpdir(), "design-system-"))
    try {
      const themeFile = join(temporary, "theme.json")
      writeFileSync(themeFile, json(themeItem(list.tokens, declined)))
      const items = plan.filter((i) => i.chosen).map((i) => join(HERE, `registry/${i.name}.json`))
      shadcn(["add", "--yes", "--overwrite", "-c", product.root, themeFile, ...items])
    } finally {
      rmSync(temporary, { recursive: true, force: true })
    }

    step = "the rules were compared with the product's components"
    const names = list.tokens.map((t) => t.name)
    const components = {}
    const rows = []
    const files = {}
    rmSync(join(product.root, FOLDER, "rules"), { recursive: true, force: true })
    for (const item of plan) {
      const exists = existsSync(item.path)
      const source = exists ? readFileSync(item.path, "utf8") : null
      const result = item.chosen ? { add: "installed", replace: "replaced", update: "replaced" }[item.action] : item.action === "skip" ? "skipped" : "left out"
      files[item.name] = { path: item.file, hash: source && fileHash(source), result }
      if (item.isHook || !exists) continue

      const entry = index.components[item.name]
      let matches = item.chosen
      let facts = entry
      if (!item.chosen) {
        const own = extractFacts(source, names)
        const ours = extractFacts(read(`components/ui/${item.name}.tsx`), names)
        matches = JSON.stringify(own) === JSON.stringify(ours)
        if (!matches) facts = { ...own, purpose: entry.purpose, inherits: {}, advice: "not matched" }
      }
      files[item.name].rulesMatch = matches
      components[item.name] = facts
      if (matches) {
        write(`rules/${item.name}.md`, read(`rules/${item.name}.md`).replaceAll("@/components/ui/", `${product.aliases.ui}/`))
        rows.push(`| [${item.name}](${item.name}.md) | ${entry.purpose} | ${entry.advice} |`)
      } else rows.push(`| ${item.name} | ${entry.purpose} | not matched: read the component's code in \`${item.file}\` |`)
    }
    const [head] = read("rules/index.md").split(/^\| \[/m)
    write("rules/index.md", `${head}${rows.join("\n")}\n`)

    step = "the layouts were copied"
    rmSync(join(product.root, FOLDER, "layouts"), { recursive: true, force: true })
    const layouts = existsSync(join(HERE, "layouts")) ? readdirSync(join(HERE, "layouts")) : []
    for (const file of layouts) write(`layouts/${file}`, read(`layouts/${file}`).replaceAll("@/components/ui/", `${product.aliases.ui}/`).replaceAll("@/layouts/", `@/${posix(relative(join(product.ui, "../.."), join(product.root, FOLDER, "layouts")))}/`))

    step = "the tokens and the check were copied"
    write("components.json", json({ importPath: product.aliases.ui, folder: posix(relative(join(product.root, FOLDER), product.ui)), components }))
    write("tokens.css", tokensCss(list.tokens, declined))
    write("tokens.json", tokensJson(list, declined, theme))
    if (declined.has("typography")) rmSync(join(product.root, FOLDER, "fonts.css"), { force: true })
    else write("fonts.css", read("tokens/fonts.css"))
    write("check.mjs", read("scripts/check.mjs"))
    write("checker.mjs", read("scripts/checker.mjs"))
    connectCss(product, declined)

    step = "the instructions for AI tools were added"
    const lines = read("templates/AGENTS.section.md").replace(/\{\{(\w+)\}\}/g, (_, key) => ({ name: system.name, version: String(system.version), layouts: layouts.length ? `\n${read("templates/layouts.md").trim().replaceAll("`layouts/", "`design-system/layouts/").replaceAll("`layouts`", "`design-system/layouts`").replaceAll("`screens/`", "the product's own folder")}\n` : "", overview: overview ? `\nWhat the product is about, in the words of its team:\n\n> ${extract}\n` : "" })[key])
    // Says nothing about a grid that the product does not have.
    connectAgents(product, declined.has("grid") ? lines.replace(/^- .*`layout-grid`.*\n/m, "") : lines)
    if (workflow) {
      const manager = MANAGERS.find(({ lock }) => existsSync(join(product.root, lock)))
      mkdirSync(dirname(workflowFile), { recursive: true })
      const text = read("templates/design-check.yml")
      writeFileSync(workflowFile, manager ? text.replace("- run: npm ci", `- run: ${manager.install}`) : text)
    }

    step = "the record was saved"
    write("install.json", json({ name: system.name, version: system.version, libraryVersion: system.libraryVersion, installedOn: new Date().toISOString().slice(0, 10), declined: [...declined], files }))
  }

  const unmatched = plan.filter((i) => !i.chosen && !i.isHook && existsSync(i.path))
  console.log(`\nInstalled version ${system.version}. Look at the changes with \`git diff\`, run the product, and commit.`)
  if (unmatched.length) console.log(`Left as they were: ${unmatched.map((i) => i.name).join(", ")}.`)
}

try {
  await main()
} catch (error) {
  if (!(error instanceof Refused)) throw error
  console.error(error.message)
  process.exitCode = 1
}
process.stdin.unref?.()
