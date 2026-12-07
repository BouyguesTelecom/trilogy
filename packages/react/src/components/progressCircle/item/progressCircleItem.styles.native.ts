import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { TextColor } from "../../text/text.types"

// Colors are read from `color` because Svg takes them as props.
type ProgressCircleItemThemeStyles = Record<TextColor, TextStyle>

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressCircleItemThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressCircleItemThemeStyles>({
            [TextColor.primary]: { color: theme.colors.colorPrimary },
            [TextColor.secondary]: { color: theme.colors.colorSecondary },
            [TextColor.information]: { color: theme.colors.colorInformation },
            [TextColor.accent]: { color: theme.colors.colorAccent },
            [TextColor.success]: { color: theme.colors.colorSuccess },
            [TextColor.warning]: { color: theme.colors.colorWarning },
            [TextColor.error]: { color: theme.colors.colorError },
            [TextColor.brand]: { color: theme.colors.colorBrand },
            [TextColor.inverse]: { color: theme.colors.colorInverse },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressCircleItemThemeStyles>>
