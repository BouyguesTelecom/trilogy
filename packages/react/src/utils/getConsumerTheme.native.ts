import themes from "@trilogy-react/constants/theme/theme"

type ConsumerTheme = (typeof themes)["default"]
const consumerThemes = themes as Record<string, ConsumerTheme>

/** Resolves a consumer-provided theme name, falling back to the required default theme. */
export function getConsumerTheme(themeName: string): ConsumerTheme {
  return consumerThemes[themeName] ?? themes.default
}
