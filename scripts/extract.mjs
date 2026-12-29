// Reads the facts about a component from its source: what it exports, its options, and the
// tokens and packages it uses. The app, the check, and the install command share this file.
import { createHash } from "node:crypto"
import { parse } from "@babel/parser"

// Options that come from Base UI, so they are not written out in the component source.
const FROM_BASE_UI = {
  Drawer: { swipeDirection: ["up", "right", "down", "left"] },
  ScrollBar: { orientation: ["horizontal", "vertical"] },
  Separator: { orientation: ["horizontal", "vertical"] },
  Slider: { orientation: ["horizontal", "vertical"] },
  Tabs: { orientation: ["horizontal", "vertical"] },
}

const keyName = (key) => key.name ?? key.value

function visit(node, fn) {
  if (!node || typeof node.type !== "string") return
  fn(node)
  for (const key of Object.keys(node)) {
    const child = node[key]
    if (Array.isArray(child)) child.forEach((item) => visit(item, fn))
    else if (child && typeof child === "object" && key !== "loc") visit(child, fn)
  }
}

/** The values of a type such as "a" | "b" or 1 | 2, or undefined if it is another kind of type. */
function values(type) {
  if (type?.type !== "TSUnionType") return undefined
  const list = type.types.map((item) => item.literal?.value)
  return list.every((value) => ["string", "number"].includes(typeof value)) ? list.map(String) : undefined
}

/** The names in a type such as "variant" | "size". */
const names = (type) => (type.type === "TSUnionType" ? type.types : [type]).map((item) => item.literal?.value)

/** `cva` calls: the values of each variant, and which one applies when none is given. */
function readCva(call) {
  const settings = Object.fromEntries((call.arguments[1]?.properties ?? []).map((p) => [keyName(p.key), p.value]))
  const entries = (object, read) => Object.fromEntries((object?.properties ?? []).map((p) => [keyName(p.key), read(p.value)]))
  return {
    variants: entries(settings.variants, (value) => value.properties.map((p) => keyName(p.key))),
    defaults: entries(settings.defaultVariants, (value) => value.value),
  }
}

const COLOR = "(?:bg|text|fill|stroke|outline|from|via|to|decoration|caret|accent|placeholder|ring(?:-offset)?|border(?:-[trblxyse])?|divide|shadow)"

/** The design tokens that a component's classes and styles use. */
function readTokens(source, allTokens) {
  const all = new Set(allTokens)
  const used = new Set()
  const add = (name) => all.has(name) && used.add(name)
  for (const [, name] of source.matchAll(new RegExp(`(?<![\\w-])${COLOR}-([a-z][a-z0-9-]*)`, "g"))) {
    // `text-sm` and `shadow-md` are sizes. `border-width` and similar are never color classes.
    if (!all.has(`--text-${name}`) && !all.has(`--shadow-${name}`) && name !== "border-width") add(`--${name}`)
  }
  for (const [, name] of source.matchAll(/(?:var\(|\((?:[a-z]+:)?)(--[\w-]+)/g)) add(name.replace(/^--color-/, "--"))
  for (const [, size] of source.matchAll(/(?<![\w-])rounded-(?:[a-z]{1,2}-)?(sm|md|lg|[2-4]?xl)(?![\w-])/g)) add(`--radius-${size}`)
  for (const [, size] of source.matchAll(/(?<![\w-])shadow-([\da-z]+)(?![\w-])/g)) add(`--shadow-${size}`)
  for (const [, size] of source.matchAll(/(?<![\w-])text-([\da-z]+)(?![\w-])/g)) add(`--text-${size}`)
  for (const [, name] of source.matchAll(/(?<![\w-])font-(heading|sans|mono)(?![\w-])/g)) add(`--font-${name}`)
  // In selectors such as [.border-b], the word is not a border.
  if (/(?<![\w-])(?:border(?:-[trblxyse])?|divide-[xy])(?![\w-])/.test(source.replace(/\.border(?:-\w)?/g, ""))) add("--border-width")
  return allTokens.filter((name) => used.has(name))
}

/**
 * @param {string} source the component's code
 * @param {string[]} tokens every token name, in the order to list them
 */
export function extractFacts(source, tokens) {
  const program = parse(source, { sourceType: "module", plugins: ["typescript", "jsx"] }).program
  const exports = []
  const types = {}
  const cva = {}
  const options = {}
  const defaults = {}
  const inherits = {}
  const imported = new Set()
  const needs = new Set()
  const packages = new Set()

  visit(program, (node) => {
    if (node.type === "ExportNamedDeclaration" && node.exportKind !== "type")
      for (const item of node.specifiers) if (item.exportKind !== "type") exports.push(keyName(item.exported))
    if (/^(Import|ExportNamed)Declaration$/.test(node.type) && node.source) {
      const from = node.source.value
      if (from.startsWith("@/components/ui/")) {
        needs.add(from.split("/").pop())
        for (const item of node.specifiers) imported.add(item.local.name)
      }
      else if (from.startsWith("@/hooks/")) needs.add(from.split("/").pop())
      else packages.add(from.split("/").slice(0, from.startsWith("@") ? 2 : 1).join("/"))
    }
    if (node.type === "TSTypeAliasDeclaration") types[node.id.name] = node.typeAnnotation
    if (node.type === "VariableDeclarator" && node.init?.callee?.name === "cva") cva[node.id.name] = readCva(node.init)
  })

  for (const node of program.body) {
    if (node.type !== "FunctionDeclaration") continue
    const part = node.id.name
    const own = {}
    const ownDefaults = {}
    const read = (type) =>
      visit(type, (t) => {
        if (t.type === "TSPropertySignature") {
          const list = values(t.typeAnnotation?.typeAnnotation)
          if (list) own[keyName(t.key)] = list
        }
        if (t.type === "TSTypeReference" && types[t.typeName.name]) read(types[t.typeName.name])
        if (t.type !== "TSTypeQuery") return
        const name = t.exprName.name
        if (cva[name]) {
          Object.assign(own, cva[name].variants)
          Object.assign(ownDefaults, cva[name].defaults)
        }
      })
    const readInherited = (type, limits = {}) => {
      if (!type || typeof type.type !== "string" || type.type === "TSIndexedAccessType") return
      const reference = type.type === "TSTypeReference" ? type.typeName.name : undefined
      if (reference && types[reference]) return readInherited(types[reference], limits)
      const [first, second] = type.typeArguments?.params ?? []
      if (reference === "Pick") return readInherited(first, { ...limits, pick: names(second) })
      if (reference === "Omit") return readInherited(first, { ...limits, omit: names(second) })
      if (type.type === "TSTypeQuery" && imported.has(type.exprName.name)) {
        // buttonVariants takes the options of Button.
        const from = type.exprName.name.replace(/^(\w)(\w*)Variants$/, (_, a, b) => a.toUpperCase() + b)
        inherits[part] = { from, ...limits }
      }
      for (const child of [...(type.types ?? []), ...(type.typeArguments?.params ?? [])]) readInherited(child, limits)
    }
    read(node.params[0]?.typeAnnotation?.typeAnnotation)
    readInherited(node.params[0]?.typeAnnotation?.typeAnnotation)
    Object.assign(own, FROM_BASE_UI[part])
    for (const p of node.params[0]?.properties ?? [])
      if (p.value?.type === "AssignmentPattern" && own[keyName(p.key)]) ownDefaults[keyName(p.key)] = p.value.right.value
    if (Object.keys(own).length) options[part] = own
    if (Object.keys(ownDefaults).length) defaults[part] = ownDefaults
  }
  // A style function such as buttonVariants takes the same options as the component.
  for (const [name, { variants }] of Object.entries(cva))
    if (exports.includes(name) && Object.keys(variants).length) options[name] = variants
  for (const map of [options, defaults, inherits])
    for (const name of Object.keys(map)) if (!exports.includes(name)) delete map[name]

  return {
    exports,
    options,
    defaults,
    inherits,
    needs: [...needs].sort(),
    packages: [...packages].filter((name) => name !== "react").sort(),
    tokens: readTokens(source, tokens),
    variables: [...new Set([...source.matchAll(/\[(--[\w-]+):|"(--[\w-]+)":/g)].map((m) => m[1] ?? m[2]))].sort(),
  }
}

/**
 * A hash that recognizes a shadcn/ui file that nobody has edited. Import lines, spaces,
 * semicolons, and the kind of quotes depend on the project's settings and formatter, so they do
 * not count.
 */
export function untouchedHash(source) {
  const text = source
    .replace(/^\s*["']use client["'];?/, "")
    .replace(/^import\s(?:[\s\S]*?\sfrom\s*)?["'][^"'\n]+["'];?/gm, "")
    .replace(/'/g, '"')
    .replace(/[\s;]+/g, "")
    .replace(/,(?=[)\]}>])/g, "")
  return createHash("sha256").update(text).digest("hex").slice(0, 16)
}

/** The start of the brief's Overview, at most 300 characters, on one line. */
export function overviewExtract(overview) {
  const text = overview.replace(/\s+/g, " ").trim()
  if (text.length <= 300) return text
  return `${text.slice(0, 297).replace(/\s+\S*$/, "")}...`
}
