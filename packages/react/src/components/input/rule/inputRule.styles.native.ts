import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type InputRuleStyles = {
  rootView: ViewStyle
  rootEnd: ViewStyle
  iconView: TextStyle
  iconValid: TextStyle
  iconInvalid: TextStyle
  textView: TextStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): InputRuleStyles => ({
  rootView: {
    paddingRight: theme.spacings.spacingXs,
    gap: theme.spacings.spacingXs,
  },
  rootEnd: {
    paddingLeft: theme.spacings.spacingXs,
  },
  iconView: {
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  iconValid: { color: theme.colors.colorSuccess },
  iconInvalid: { color: theme.colors.colorSecondary },
  textView: {
    color: theme.colors.colorPrimary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, InputRuleStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<InputRuleStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, InputRuleStyles>>
