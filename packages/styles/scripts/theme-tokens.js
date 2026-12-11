// Transform resolved Figma semantic tokens into the existing React Native theme shape.
const camel = (value) =>
  value
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, letter) => letter.toUpperCase())
    .replace(/^./, (letter) => letter.toLowerCase())

function entries(group, prefix, omitRepeatedPrefix = false) {
  if (!group || typeof group !== "object")
    throw new Error(`Missing ${prefix} token group`)
  return Object.entries(group).map(([name, token]) => {
    if (!token || !("$value" in token))
      throw new Error(`Invalid ${prefix}/${name} token`)
    const repeated =
      omitRepeatedPrefix &&
      (name.toLowerCase() === prefix.toLowerCase() ||
        name.toLowerCase().startsWith(`${prefix.toLowerCase()}-`))
    const key = camel(repeated ? name : `${prefix}-${name}`)
    const value = token.$value
    if (token.$type !== "color") return [key, value]
    if (
      !value ||
      !Array.isArray(value.components) ||
      value.components.length !== 3 ||
      typeof value.hex !== "string"
    ) {
      throw new Error(`Invalid color ${prefix}/${name}`)
    }
    if (value.alpha === 0) return [key, "transparent"]
    if (typeof value.alpha === "number" && value.alpha < 1) {
      return [
        key,
        `rgba(${value.components.map((component) => Math.round(component * 255)).join(", ")}, ${value.alpha})`,
      ]
    }
    return [key, value.hex.toLowerCase()]
  })
}

function objectFromUniqueEntries(list) {
  const result = {}
  for (const [key, value] of list) {
    if (Object.hasOwn(result, key))
      throw new Error(`Duplicate theme token: ${key}`)
    result[key] = value
  }
  return result
}

export function buildTheme({ light, dark, dimensions, fonts }) {
  const colors = (tokens) =>
    objectFromUniqueEntries([
      ...entries(tokens.Background, "background", true),
      ...entries(tokens.Color?.font, "color"),
      ...entries(tokens.Border, "border"),
    ])
  const lightColors = colors(light)
  const darkColors = colors(dark)
  const lightKeys = Object.keys(lightColors).sort()
  const darkKeys = Object.keys(darkColors).sort()
  if (JSON.stringify(lightKeys) !== JSON.stringify(darkKeys))
    throw new Error("Light and dark color token names differ")
  return {
    colors: { light: lightColors, dark: darkColors },
    fonts: objectFromUniqueEntries([
      ...entries(fonts.Family, "font-family"),
      ...entries(fonts.Weight, "font-weight"),
      ...entries(fonts.Size, "font-size"),
    ]),
    radius: objectFromUniqueEntries(entries(dimensions.Radius, "radius")),
    spacings: objectFromUniqueEntries(entries(dimensions.Spacing, "spacing")),
    borderWidths: objectFromUniqueEntries(entries(dimensions.Border, "border")),
    iconSizes: objectFromUniqueEntries(entries(dimensions.Icon, "icon")),
    sizes: objectFromUniqueEntries(entries(dimensions.size, "size")),
  }
}

// Icon components are not Figma tokens; the consumer theme can swap the library here.
const ICONS_IMPORT = `import {
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Info,
  OctagonExclamationPoint,
  TriangleExclamationPoint,
} from "lucide-react-native"

import type { ThemeIcon } from "./themeIcon"
`
const ICONS_BLOCK = `  icons: {
    alertError: OctagonExclamationPoint as ThemeIcon,
    alertSuccess: CircleCheck as ThemeIcon,
    alertWarning: TriangleExclamationPoint as ThemeIcon,
    alertInformation: Info as ThemeIcon,
    expandIconAccordion: ChevronDown as ThemeIcon,
    breadcrumbSeparator: ChevronRight as ThemeIcon,
  },
`

const WEB_ICONS_IMPORT = `import type { ThemeIcon } from "./themeIcon"

const noIcon: ThemeIcon = () => null
`
const WEB_ICONS_BLOCK = `  icons: {
    alertError: noIcon as ThemeIcon,
    alertSuccess: noIcon as ThemeIcon,
    alertWarning: noIcon as ThemeIcon,
    alertInformation: noIcon as ThemeIcon,
    expandIconAccordion: noIcon as ThemeIcon,
    breadcrumbSeparator: noIcon as ThemeIcon,
  },
`

// Web must not load the native icon library: theme.web.ts keeps the same shape with empty icons.
export function renderTheme(theme, { icons = true } = {}) {
  // JSON object literals are valid TypeScript; unquote identifier keys for readability.
  const body = JSON.stringify(theme, null, 2)
    .replace(/^(\s*)"([a-zA-Z_$][\w$]*)":/gm, "$1$2:")
    .replace(/([^\n,{])(?=\n\s*})/g, "$1,")
    .replace(
      /^ {2}sizes: \{/m,
      `${icons ? ICONS_BLOCK : WEB_ICONS_BLOCK}  sizes: {`
    )
  return `// Generated from figma tokens. Do not edit directly.\n${icons ? ICONS_IMPORT : WEB_ICONS_IMPORT}\nconst defaultTheme = ${body} as const\nconst themes: { default: typeof defaultTheme } = { default: defaultTheme }\n\nexport default themes\n`
}
