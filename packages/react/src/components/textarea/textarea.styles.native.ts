import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type Styles = {
  container: ViewStyle
  inputText: TextStyle
  inputDisabled: TextStyle
  requiredText: TextStyle
  counterText: TextStyle
  counterDisabled: TextStyle
}

type TextareaFixedStyles = {
  container: ViewStyle
  input: TextStyle
  counter: TextStyle
}

export const styles: TextareaFixedStyles = StyleSheet.create({
  container: { alignSelf: "stretch" },
  input: {
    alignSelf: "stretch",
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    textAlignVertical: "top",
  },
  counter: { position: "absolute" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, Styles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<Styles>({
            container: { gap: theme.spacings.spacingXxs },
            inputText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              paddingHorizontal: theme.spacings.spacingSm,
              paddingVertical: theme.spacings.spacingXs,
            },
            inputDisabled: { color: theme.colors.colorDisabled },
            requiredText: { color: theme.colors.colorAccent },
            counterText: {
              right: theme.spacings.spacingSm,
              bottom: theme.spacings.spacingXs,
              color: theme.colors.colorSecondary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
            },
            counterDisabled: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, Styles>>
