import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type Styles = {
  container: ViewStyle
  controlBase: ViewStyle
  controlFocused: ViewStyle
  controlDisabled: ViewStyle
  controlSuccess: ViewStyle
  controlWarning: ViewStyle
  controlError: ViewStyle
  inputText: TextStyle
  inputDisabled: TextStyle
  sampleText: TextStyle
  helpDefault: TextStyle
  helpSuccess: TextStyle
  helpWarning: TextStyle
  helpError: TextStyle
  helpDisabled: TextStyle
  requiredText: TextStyle
  counterText: TextStyle
  counterDisabled: TextStyle
}
type TextareaFixedStyles = {
  container: ViewStyle
  input: TextStyle
  counter: TextStyle
  controlFocused: ViewStyle
}

export const styles: TextareaFixedStyles = StyleSheet.create({
  container: { alignSelf: "stretch" },
  input: { textAlignVertical: "top" },
  counter: { position: "absolute", right: 0, bottom: 0 },
  controlFocused: { outlineStyle: "solid", outlineOffset: 0 },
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
        const helpText: TextStyle = {
          fontFamily: theme.fonts.fontFamilyPrimary,
          fontSize: theme.fonts.fontSizeSm,
        }
        return [
          mode,
          StyleSheet.create<Styles>({
            container: { gap: theme.spacings.spacingXxs },
            controlBase: {
              borderWidth: theme.borderWidths.borderWidthSm,
              borderColor: theme.colors.borderMainHover,
              borderRadius: theme.radius.radiusSm,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            controlFocused: {
              outlineWidth: theme.borderWidths.borderWidthMd,
              outlineColor: theme.colors.borderMainHover,
            },
            controlDisabled: { borderColor: theme.colors.borderDisabled },
            controlSuccess: { borderColor: theme.colors.borderSuccess },
            controlWarning: { borderColor: theme.colors.borderWarning },
            controlError: { borderColor: theme.colors.borderError },
            inputText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              paddingHorizontal: theme.spacings.spacingSm,
              paddingVertical: theme.spacings.spacingXs,
            },
            inputDisabled: { color: theme.colors.colorDisabled },
            sampleText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
            },
            helpDefault: { ...helpText, color: theme.colors.colorPrimary },
            helpSuccess: { ...helpText, color: theme.colors.colorSuccess },
            helpWarning: { ...helpText, color: theme.colors.colorWarning },
            helpError: { ...helpText, color: theme.colors.colorError },
            helpDisabled: { ...helpText, color: theme.colors.colorDisabled },
            requiredText: { color: theme.colors.colorAccent },
            counterText: {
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
