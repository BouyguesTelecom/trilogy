import type { TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, object>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(Object.keys(modes.colors).map((mode) => [mode, {}])),
  ])
) as Record<string, Record<TrilogyThemeMode, object>>
