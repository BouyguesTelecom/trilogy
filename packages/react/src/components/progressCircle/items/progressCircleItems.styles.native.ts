import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

// The track color is read from `color` because Svg takes colors as props.
type ProgressCircleItemsThemeStyles = { track: TextStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressCircleItemsThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressCircleItemsThemeStyles>({
            track: { color: theme.colors.borderPrimary },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressCircleItemsThemeStyles>>
