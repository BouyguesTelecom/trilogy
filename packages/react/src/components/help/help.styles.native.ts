import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { HelpStatus } from "./help.types"

type HelpStyles = {
  text: TextStyle
  success: TextStyle
  warning: TextStyle
  error: TextStyle
  disabled: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, HelpStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<HelpStyles>({
            text: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
            },
            [HelpStatus.success]: { color: theme.colors.colorSuccess },
            [HelpStatus.warning]: { color: theme.colors.colorWarning },
            [HelpStatus.error]: { color: theme.colors.colorError },
            disabled: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, HelpStyles>>
