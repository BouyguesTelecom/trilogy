import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type CardHeaderStyles = { baseView: ViewStyle; baseText: TextStyle }

const styleFactory = (theme: ActiveTrilogyTheme): CardHeaderStyles => ({
  baseView: {
    padding: theme.spacings.spacingMd,
    backgroundColor: theme.colors.backgroundSecondary,
  },
  baseText: { color: theme.colors.colorInverse },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CardHeaderStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<CardHeaderStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CardHeaderStyles>>
