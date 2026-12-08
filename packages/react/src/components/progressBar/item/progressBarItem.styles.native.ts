import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

import { TextColor } from "../../text/text.types"

type ProgressBarItemStyles = Record<TextColor, ViewStyle>
type ProgressBarItemFixedStyles = { base: ViewStyle }

export const styles: ProgressBarItemFixedStyles = StyleSheet.create({
  base: { flexBasis: 0, flexShrink: 0, minWidth: 0 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressBarItemStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressBarItemStyles>({
            [TextColor.primary]: {
              backgroundColor: theme.colors.colorPrimary,
            },
            [TextColor.secondary]: {
              backgroundColor: theme.colors.colorSecondary,
            },
            [TextColor.information]: {
              backgroundColor: theme.colors.colorInformation,
            },
            [TextColor.accent]: { backgroundColor: theme.colors.colorAccent },
            [TextColor.success]: { backgroundColor: theme.colors.colorSuccess },
            [TextColor.warning]: { backgroundColor: theme.colors.colorWarning },
            [TextColor.error]: { backgroundColor: theme.colors.colorError },
            [TextColor.brand]: { backgroundColor: theme.colors.colorBrand },
            [TextColor.inverse]: { backgroundColor: theme.colors.colorInverse },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressBarItemStyles>>
