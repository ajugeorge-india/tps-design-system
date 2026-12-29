// The rules of the design system check. It works on text only, so it can run anywhere: in
// check.mjs, and in the Design System Generator, which checks layouts with it.
import { dirname, extname, relative, resolve, sep } from "node:path"
import { parse } from "@babel/parser"
import postcss from "postcss"
import valueParser from "postcss-value-parser"

export class CannotRun extends Error {}

const PALETTE = "slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"
const PALETTE_COLOR = new RegExp(`^(?:(?:${PALETTE})-(?:50|[1-9]00|950)|white|black)$`)
const TAILWIND_VARIABLES = /^--(?:tw|container|tracking|leading|font-weight|ease|animate|blur|perspective|aspect|drop-shadow|inset-shadow|text-shadow|default)-/
const COLOR_WORDS = new Set("aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen".split(" "))
const COLOR_FUNCTIONS = new Set(["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color"])
const FIXED_LENGTH = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:px|rem|em|pt|pc|cm|mm|in|q|ch|ex)$/i

// Tailwind words that follow bg-, text-, and border- and are not colors.
const NOT_COLORS = {
  bg: /^(?:auto|cover|contain|fixed|local|scroll|none|center|top|bottom|left|right|repeat|no-repeat|(?:top|bottom|left|right|repeat|no-repeat|gradient|linear|radial|conic|clip|origin|blend|opacity|position|size)-.+|(?:linear|radial|conic))$/,
  text: /^(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|(?:opacity|shadow)(?:-.+)?)$/,
  border: /^(?:solid|dashed|dotted|double|hidden|none|collapse|separate|spacing-.+|opacity-.+|\d+|[xytrblse](?:-.+)?)$/,
}

const isSpacingProp = (p) => /^(?:padding|margin|scroll-padding|scroll-margin)(?:-|$)|^(?:row-|column-)?gap$/.test(p)
const isSizeProp = (p) => p === "font-size" || p === "font" || /^border(?:-.+)?-radius$/.test(p) || /^border(?:-.+)?-width$/.test(p) || /^border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?$/.test(p) || p === "box-shadow"
const isColorProp = (p) => p === "color" || p === "fill" || p === "stroke" || p === "box-shadow" || p === "text-shadow" || p === "outline" || /^background(?:-color|-image)?$/.test(p) || /^border(?!-(?:radius|spacing|collapse|style|width))/.test(p) || /-color$/.test(p)

// ---------- one run ----------

/** `root` is the folder that file names start from, and `here` the one that `index.folder` starts from. */
export function createChecker({ tokens, index, productVariables, productColors, root = "/", here = "/scripts" }) {
  const known = new Set(tokens.map((t) => t.name))
  // Raw scales such as --brand-9 have no Tailwind class, so only semantic colors count here.
  const colors = new Set(tokens.filter((t) => t.layer === "semantic").map((t) => t.name.slice(2)).filter((n) => !/^(?:radius|font|text|spacing|breakpoint|shadow|elevation|grid|border-width|default)/.test(n)))
  const textSizes = new Set(tokens.filter((t) => /^--text-[a-z0-9]+$/.test(t.name)).map((t) => t.name.slice(7)))
  for (const c of Object.values(index.components)) for (const v of c.variables ?? []) known.add(v)
  const violations = []
  const isKnownVariable = (v) =>
    known.has(v) || productVariables.has(v) || TAILWIND_VARIABLES.test(v) || (v.startsWith("--color-") && (colors.has(v.slice(8)) || productColors.has(v.slice(8))))

  const report = (file, line, rule, found, help) => violations.push({ file, line, rule, found, help })
  const HELP = {
    color: "Use a color token, such as bg-primary. See the token list.",
    spacing: "Use a spacing step, such as p-4. One step is --spacing.",
    size: "Use a size token, such as text-sm, rounded-lg, shadow-md, or border.",
    token: "Use a name from the token list.",
  }

  function checkVariables(text, at) {
    for (const [, v] of text.matchAll(/(?:var\(\s*|\((?:[a-z-]+:)?)(--[\w-]+)/g)) if (!isKnownVariable(v)) at("unknown-token", v, HELP.token)
  }

  function rawColorIn(value) {
    let found = null
    valueParser(value).walk((node) => {
      if (found) return false
      if (node.type === "function") {
        const name = node.value.toLowerCase()
        if (name === "url") return false
        if (COLOR_FUNCTIONS.has(name)) {
          const inner = valueParser.stringify(node.nodes)
          if (!/^\s*from\s+var\(/.test(inner)) found = valueParser.stringify(node)
          return false
        }
      }
      if (node.type === "word" && (/^#[\da-f]{3,8}$/i.test(node.value) || COLOR_WORDS.has(node.value.toLowerCase()))) found = node.value
    })
    return found
  }

  function fixedLengthIn(value) {
    let found = null
    valueParser(value).walk((node) => {
      if (node.type === "function" && node.value.toLowerCase() === "url") return false
      if (found || node.type !== "word") return
      // Tailwind accepts calc(1rem+2px) without spaces, so split at the signs.
      found = node.value.split(/(?<=[a-z%\d])[-+*](?=[\d.])/i).find((x) => FIXED_LENGTH.test(x) && parseFloat(x) !== 0) ?? null
    })
    return found
  }

  function checkDeclaration(prop, value, at) {
    if (prop.startsWith("--")) return
    checkVariables(value, at)
    if (isColorProp(prop)) {
      const c = rawColorIn(value)
      if (c) at("raw-color", `${prop}: ${c}`, HELP.color)
    }
    if (isSpacingProp(prop)) {
      const l = fixedLengthIn(value)
      if (l) at("raw-spacing", `${prop}: ${l}`, HELP.spacing)
    }
    if (isSizeProp(prop)) {
      const l = fixedLengthIn(value)
      if (l) at("raw-size", `${prop}: ${l}`, HELP.size)
    }
  }

  // Splits "md:hover:p-4" at colons that are outside brackets, and returns the last part.
  function withoutPrefixes(name) {
    let depth = 0
    let start = 0
    for (let i = 0; i < name.length; i++) {
      if ("[(".includes(name[i])) depth++
      else if ("])".includes(name[i])) depth--
      else if (name[i] === ":" && depth === 0) start = i + 1
    }
    return name.slice(start).replace(/^!|!$/g, "").replace(/^-/, "")
  }

  function checkClass(name, at) {
    const base = withoutPrefixes(name)
    if (!base) return
    const whole = base.match(/^\[([\w-]+):(.+)\]$/)
    if (whole) return checkDeclaration(whole[1], whole[2].replaceAll("_", " "), at)
    checkVariables(base, at)

    const m = base.match(/^([a-z][a-z-]*?)-(\[.+\]|\(.+\)|[^[(]+?)(?:\/(?:[\w.%-]+|\[.+\]|\(.+\)))?$/)
    if (!m) return
    // Settle multi-part prefixes such as border-x or rounded-t.
    const bracket = base.match(/^([a-z][a-z-]*)-\[(.+?)\](?:\/.+)?$/)
    if (bracket) {
      const [, prefix, raw] = bracket
      const value = raw.replaceAll("_", " ")
      const hint = value.match(/^(color|length):(.+)$/)
      const inner = hint ? hint[2] : value
      if (/^(?:bg|text|border|ring|ring-offset|outline|divide|fill|stroke|shadow|inset-shadow|inset-ring|from|via|to|accent|caret|decoration|placeholder)(?:-[xytrblse])?$/.test(prefix)) {
        const c = rawColorIn(inner)
        if (c) return at("raw-color", name, HELP.color)
      }
      const l = fixedLengthIn(inner)
      if (!l) return
      if (/^(?:scroll-)?[pm][xytrblse]?$|^gap(?:-[xy])?$|^space-[xy]$/.test(prefix)) return at("raw-spacing", name, HELP.spacing)
      if (/^text$|^rounded(?:-(?:[trblse]|tl|tr|bl|br|ss|se|es|ee))?$|^(?:shadow|inset-shadow)$|^(?:border|divide)(?:-[xytrblse])?$/.test(prefix)) return at("raw-size", name, HELP.size)
      return
    }
    if (/^(?:border(?:-[xytrblse])?|divide-[xy])-[1-9]\d*$/.test(base)) return at("raw-size", name, HELP.size)

    const color = base.match(/^(?:bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|divide|fill|stroke|shadow|inset-shadow|inset-ring|from|via|to|accent|caret|decoration|placeholder)-([a-z][\w-]*)(?:\/.+)?$/)
    if (!color) return
    if (PALETTE_COLOR.test(color[1])) return at("raw-color", name, HELP.color)

    const simple = base.match(/^(bg|text|border)-(?:[xytrblse]-)?([a-z][\w-]*)(?:\/.+)?$/)
    if (!simple) return
    const [, kind, word] = simple
    if (["transparent", "current", "inherit"].includes(word) || colors.has(word) || productColors.has(word)) return
    if (NOT_COLORS[kind].test(word) || (kind === "text" && textSizes.has(word))) return
    at("unknown-token", name, `${kind}-${word} does not exist. ${HELP.token}`)
  }

  const checkClasses = (text, at) => text.split(/\s+/).filter(Boolean).forEach((c) => checkClass(c, at))

  // ---------- code files ----------

  function checkCode(file, source) {
    const ext = extname(file)
    let ast
    try {
      ast = parse(source, { sourceType: "module", errorRecovery: true, plugins: ["typescript", ...(ext === ".ts" ? [] : ["jsx"])] })
    } catch (error) {
      throw new CannotRun(`${file}: ${error.message}`)
    }
    const found = []
    const at = (line) => (rule, what, help) => found.push([line, rule, what, help])
    const imports = new Map()
    const constants = new Map()

    walk(ast.program, (node) => {
      if (node.type === "ImportDeclaration") {
        const name = componentName(node.source.value, file)
        if (!name) return
        const entry = index.components[name]
        if (!entry) return at(node.loc.start.line)("unknown-component", node.source.value, "This component is not in rules/index.md. Use one that is.")
        for (const s of node.specifiers) if (s.type === "ImportSpecifier") imports.set(s.local.name, { name, part: s.imported.name ?? s.imported.value })
      }
      if (node.type === "VariableDeclarator" && node.id.type === "Identifier" && node.init) constants.set(node.id.name, node.init)
    })

    const rulesFile = (name) => `See rules/${name}.md.`
    const checkOption = (target, option, valueNode) => {
      const allowed = optionValues(target, option)
      if (!allowed) return
      for (const literal of results(valueNode, true))
        if (!allowed.includes(String(literal.value))) at(literal.loc.start.line)("unknown-variant", `${target.part} ${option}="${literal.value}"`, `Use ${allowed.join(", ")}. ${rulesFile(target.name)}`)
    }

    const seen = new Set()
    // Reads every string that can end up in a class list.
    function readClasses(node) {
      if (!node || seen.has(node)) return
      seen.add(node)
      switch (node.type) {
        case "StringLiteral":
          return node.value.split("\n").forEach((line, i) => checkClasses(line, at(node.loc.start.line + i)))
        case "TemplateLiteral":
          node.quasis.forEach((q, i) => {
            let text = q.value.cooked ?? ""
            // A word touching ${...} is only part of a class name, so it cannot be checked.
            if (i > 0) text = text.replace(/^\S+/, "")
            if (i < node.quasis.length - 1) text = text.replace(/\S+$/, "")
            text.split("\n").forEach((line, k) => checkClasses(line, at(q.loc.start.line + k)))
          })
          return node.expressions.forEach(readClasses)
        case "JSXExpressionContainer":
          return readClasses(node.expression)
        case "ConditionalExpression":
          readClasses(node.consequent)
          return readClasses(node.alternate)
        case "LogicalExpression":
          if (node.operator !== "&&") readClasses(node.left)
          return readClasses(node.right)
        case "BinaryExpression":
          if (node.operator !== "+") return
          readClasses(node.left)
          return readClasses(node.right)
        case "ArrayExpression":
          return node.elements.forEach(readClasses)
        case "ObjectExpression":
          return node.properties.forEach((p) => {
            if (p.type !== "ObjectProperty") return
            if (p.key.type === "StringLiteral") readClasses(p.key)
            readClasses(p.value)
          })
        case "TSAsExpression":
        case "TSSatisfiesExpression":
        case "TSNonNullExpression":
          return readClasses(node.expression)
        case "Identifier":
          return readClasses(constants.get(node.name))
        case "MemberExpression":
          return readClasses(node.object)
        case "CallExpression":
          if (isClassHelper(node) || node.callee.type === "MemberExpression") {
            if (node.callee.type === "MemberExpression") readClasses(node.callee.object)
            node.arguments.forEach(readClasses)
          }
      }
    }

    function readStyle(node) {
      if (node?.type === "Identifier") node = constants.get(node.name)
      while (node && /^TS(?:As|Satisfies)Expression$/.test(node.type)) node = node.expression
      if (node?.type !== "ObjectExpression") return
      for (const p of node.properties) {
        if (p.type !== "ObjectProperty") continue
        const key = p.key.name ?? p.key.value
        const prop = key.startsWith("--") ? key : key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
        for (const v of results(p.value, true)) {
          const value = v.type === "NumericLiteral" ? (v.value === 0 ? "0" : `${v.value}px`) : v.value
          checkDeclaration(prop, value, at(v.loc.start.line))
        }
      }
    }

    walk(ast.program, (node) => {
      if (node.type === "JSXAttribute" && typeof node.name.name === "string") {
        if (/^class$|[cC]lassName$/.test(node.name.name)) readClasses(node.value)
        if (node.name.name === "style" && node.value?.type === "JSXExpressionContainer") readStyle(node.value.expression)
      }
      if (node.type === "CallExpression") {
        if (isClassHelper(node)) node.arguments.forEach(readClasses)
        const target = node.callee.type === "Identifier" && imports.get(node.callee.name)
        if (target && node.arguments[0]?.type === "ObjectExpression")
          for (const p of node.arguments[0].properties) if (p.type === "ObjectProperty") checkOption(target, p.key.name ?? p.key.value, p.value)
      }
      if (node.type === "JSXOpeningElement" && node.name.type === "JSXIdentifier" && imports.has(node.name.name))
        for (const a of node.attributes) if (a.type === "JSXAttribute" && a.value) checkOption(imports.get(node.name.name), a.name.name, a.value)
    })
    finish(file, found, (ast.comments ?? []).map((c) => ({ text: c.value, line: c.loc.end.line })))
  }

  // ---------- CSS files ----------

  function checkCss(file, source) {
    let css
    try {
      css = postcss.parse(source, { from: file })
    } catch (error) {
      throw new CannotRun(`${file}: ${error.message}`)
    }
    const found = []
    const comments = []
    css.walk((node) => {
      const at = (rule, what, help) => found.push([node.source.start.line, rule, what, help])
      if (node.type === "comment") comments.push({ text: node.text, line: node.source.end.line })
      if (node.type === "decl") checkDeclaration(node.prop.toLowerCase(), node.value, at)
      if (node.type === "atrule" && node.name === "apply") checkClasses(node.params, at)
    })
    finish(file, found, comments)
  }

  function finish(file, found, comments) {
    const excused = new Set()
    for (const c of comments) {
      const m = c.text.match(/design-check-ignore\s*(?::\s*([\s\S]*))?/)
      if (!m) continue
      if (m[1]?.trim()) excused.add(c.line + 1)
      else report(file, c.line, "ignore-without-reason", "design-check-ignore", "Write design-check-ignore: and the reason.")
    }
    const done = new Set()
    for (const [line, rule, what, help] of found) {
      const key = `${line} ${rule} ${what}`
      if (excused.has(line) || done.has(key)) continue
      done.add(key)
      report(file, line, rule, what, help)
    }
  }

  // A part such as AlertDialogAction takes its variants from Button.
  function optionValues({ name, part }, option) {
    const component = index.components[name]
    const own = component.options?.[part]?.[option]
    if (own) return own
    const from = component.inherits?.[part]
    if (!from?.options.includes(option)) return undefined
    return Object.values(index.components).map((c) => c.options?.[from.from]?.[option]).find(Boolean)
  }

  const folder = resolve(here, index.folder)
  function componentName(source, file) {
    if (source.startsWith(`${index.importPath}/`)) return source.slice(index.importPath.length + 1).replace(/\.(?:tsx?|jsx?)$/, "")
    if (!source.startsWith(".")) return null
    const target = resolve(root, dirname(file), source)
    return target.startsWith(folder + sep) ? relative(folder, target).replace(/\.(?:tsx?|jsx?)$/, "") : null
  }

  return { checkCode, checkCss, violations }
}

const isClassHelper = (node) => node.callee.type === "Identifier" && ["cn", "cva", "clsx"].includes(node.callee.name)

// The literal values an expression can have. Anything worked out at run time is left out.
function results(node, numbers = false) {
  if (!node) return []
  if (node.type === "JSXExpressionContainer") return results(node.expression, numbers)
  if (node.type === "StringLiteral" || (numbers && node.type === "NumericLiteral")) return [node]
  if (numbers && node.type === "UnaryExpression" && node.argument.type === "NumericLiteral") return [{ ...node.argument, value: -node.argument.value }]
  if (node.type === "TemplateLiteral" && node.quasis.length === 1) return [{ type: "StringLiteral", value: node.quasis[0].value.cooked, loc: node.loc }]
  if (node.type === "ConditionalExpression") return [...results(node.consequent, numbers), ...results(node.alternate, numbers)]
  if (node.type === "LogicalExpression") return [...results(node.left, numbers), ...results(node.right, numbers)]
  if (/^TS(?:As|Satisfies)Expression$/.test(node.type)) return results(node.expression, numbers)
  return []
}

function walk(node, visit) {
  if (!node || typeof node.type !== "string") return
  visit(node)
  for (const key of Object.keys(node)) {
    if (key === "loc" || key.endsWith("Comments")) continue
    const child = node[key]
    if (Array.isArray(child)) child.forEach((c) => walk(c, visit))
    else if (child && typeof child === "object") walk(child, visit)
  }
}
