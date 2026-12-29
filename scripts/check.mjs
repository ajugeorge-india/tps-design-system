#!/usr/bin/env node
// Design system check.
// Usage: node scripts/check.mjs [paths...] [--changed <branch>] [--json]
// Exit codes: 0 no violations, 1 violations, 2 the check could not run.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { dirname, extname, join, relative, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"
import { CannotRun, createChecker } from "./checker.mjs"

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = process.cwd()
const CODE = [".tsx", ".ts", ".jsx", ".js"]
const SKIP_FOLDERS = new Set(["node_modules", "dist", "build", "out", ".next", ".git", "coverage"])

// ---------- design system data ----------

// The delivered repository keeps these files in separate folders. In a product they sit
// beside this script.
function readData(...candidates) {
  const file = candidates.map((c) => join(HERE, c)).find((f) => existsSync(f))
  if (!file) throw new CannotRun(`Cannot find ${candidates.join(" or ")}`)
  return { file, data: JSON.parse(readFileSync(file, "utf8")) }
}

// ---------- files ----------

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 28 }).split("\0").filter(Boolean)

function allFiles(folder) {
  try {
    return git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", folder).filter((f) => existsSync(resolve(ROOT, f)))
  } catch {
    const list = []
    const visit = (dir) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory() && !SKIP_FOLDERS.has(e.name)) visit(join(dir, e.name))
        else if (e.isFile()) list.push(relative(ROOT, join(dir, e.name)))
      }
    }
    visit(resolve(ROOT, folder))
    return list
  }
}

function changedFiles(branch) {
  try {
    const base = execFileSync("git", ["merge-base", branch, "HEAD"], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
    return [...git("diff", "-z", "--name-only", "--relative", "--diff-filter=d", base), ...git("ls-files", "-z", "--others", "--exclude-standard")]
  } catch {
    throw new CannotRun(`Cannot compare with "${branch}". Check that this is a Git repository and that the branch exists.`)
  }
}

function main() {
  const args = process.argv.slice(2)
  const json = args.includes("--json")
  const at = args.indexOf("--changed")
  const branch = at >= 0 ? args[at + 1] : null
  if (at >= 0 && (!branch || branch.startsWith("--"))) throw new CannotRun("--changed needs a branch name")
  const paths = args.filter((a, i) => !a.startsWith("--") && !(at >= 0 && i === at + 1))
  const unknown = args.find((a) => a.startsWith("--") && !["--json", "--changed"].includes(a))
  if (unknown) throw new CannotRun(`Unknown option ${unknown}`)

  const tokenList = readData("../tokens/tokens.json", "tokens.json")
  const { data: index } = readData("../registry/components.json", "components.json")
  const own = [resolve(HERE, index.folder), HERE, dirname(tokenList.file)]
  const isOwn = (f) => own.some((o) => resolve(ROOT, f).startsWith(o + sep))
  const usable = (f) => [...CODE, ".css"].includes(extname(f)) && !f.split(sep).some((p) => SKIP_FOLDERS.has(p)) && !isOwn(f)

  const everything = allFiles(".").filter(usable)
  const productVariables = new Set()
  const productColors = new Set()
  for (const f of everything) {
    const text = readFileSync(resolve(ROOT, f), "utf8")
    const pattern = f.endsWith(".css") ? /(--[\w-]+)\s*:/g : /["'`[](--[\w-]+)["'`]?\]?\s*:/g
    for (const [, v] of text.matchAll(pattern)) {
      productVariables.add(v)
      if (f.endsWith(".css") && v.startsWith("--color-")) productColors.add(v.slice(8))
    }
  }

  let files = everything
  if (paths.length) {
    const picked = new Set()
    for (const p of paths) {
      const full = resolve(ROOT, p)
      if (!existsSync(full)) throw new CannotRun(`No such file or folder: ${p}`)
      const list = statSync(full).isDirectory() ? allFiles(p) : [relative(ROOT, full)]
      list.filter(usable).forEach((f) => picked.add(f))
    }
    files = [...picked]
  }
  if (branch) {
    const changed = new Set(changedFiles(branch))
    files = files.filter((f) => changed.has(f))
  }

  const checker = createChecker({ tokens: tokenList.data.tokens, index, productVariables, productColors, root: ROOT, here: HERE })
  for (const f of files.sort()) {
    const source = readFileSync(resolve(ROOT, f), "utf8")
    if (f.endsWith(".css")) checker.checkCss(f, source)
    else checker.checkCode(f, source)
  }
  const list = checker.violations.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
  if (json) console.log(JSON.stringify(list, null, 2))
  else {
    list.forEach((v) => console.log(`${v.file}:${v.line}  ${v.rule}  ${v.found}  ${v.help}`))
    console.log(list.length ? `\n${list.length} violation${list.length === 1 ? "" : "s"} in ${new Set(list.map((v) => v.file)).size} of ${files.length} files` : `No violations in ${files.length} files`)
    const { data: installed } = readData("../design-system.json", "install.json")
    console.log(`Checked with version ${installed.version} of ${installed.name}.`)
  }
  return list.length ? 1 : 0
}

try {
  process.exitCode = main()
} catch (error) {
  console.error(error instanceof CannotRun ? `The check could not run. ${error.message}` : error)
  process.exitCode = 2
}
