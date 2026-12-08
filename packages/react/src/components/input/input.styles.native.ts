import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type InputFixedStyles = {
  containerView: ViewStyle
  controlBase: ViewStyle
  controlFocused: ViewStyle
  addOnView: ViewStyle
  inputBase: TextStyle
  inputAddOn: TextStyle
  inputFocused: TextStyle
}

export const styles: InputFixedStyles = StyleSheet.create({
  containerView: { alignSelf: "stretch" },
  controlBase: { flexDirection: "row", alignItems: "center" },
  controlFocused: { outlineStyle: "solid", outlineOffset: 0 },
  addOnView: { justifyContent: "center", alignItems: "center" },
  inputBase: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  inputAddOn: { flexGrow: 1, flexShrink: 1, minWidth: 0, borderWidth: 0 },
  inputFocused: { outlineStyle: "solid", outlineOffset: 0 },
})

type InputStyles = {
  containerView: ViewStyle
  controlBase: ViewStyle
  controlFocused: ViewStyle
  controlDisabled: ViewStyle
  controlSuccess: ViewStyle
  controlWarning: ViewStyle
  controlError: ViewStyle
  addOnView: ViewStyle
  addOnText: TextStyle
  sampleText: TextStyle
  helpDefault: TextStyle
  helpSuccess: TextStyle
  helpWarning: TextStyle
  helpError: TextStyle
  helpDisabled: TextStyle
  requiredText: TextStyle
  inputBase: TextStyle
  inputAddOn: TextStyle
  inputFocused: TextStyle
  inputDisabled: TextStyle
  inputSuccess: TextStyle
  inputWarning: TextStyle
  inputError: TextStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): InputStyles => ({
  containerView: { gap: theme.spacings.spacingXxs },
  controlBase: {
    minHeight: theme.sizes.sizeMd,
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
  addOnView: {
    paddingHorizontal: theme.spacings.spacingXs,
  },
  addOnText: {
    color: theme.colors.colorSecondary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
  },
  sampleText: {
    color: theme.colors.colorPrimary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  helpDefault: {
    color: theme.colors.colorPrimary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  helpSuccess: {
    color: theme.colors.colorSuccess,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  helpWarning: {
    color: theme.colors.colorWarning,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  helpError: {
    color: theme.colors.colorError,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  helpDisabled: {
    color: theme.colors.colorDisabled,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeSm,
  },
  requiredText: { color: theme.colors.colorAccent },
  inputBase: {
    minHeight: theme.sizes.sizeMd,
    paddingHorizontal: theme.spacings.spacingSm,
    paddingVertical: theme.spacings.spacingXs,
    borderWidth: theme.borderWidths.borderWidthSm,
    borderColor: theme.colors.borderMainHover,
    borderRadius: theme.radius.radiusSm,
    backgroundColor: theme.colors.backgroundPrimary,
    color: theme.colors.colorPrimary,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
  },
  inputAddOn: {
    backgroundColor: theme.colors.backgroundTransparent,
  },
  inputFocused: {
    outlineWidth: theme.borderWidths.borderWidthMd,
    outlineColor: theme.colors.borderMainHover,
  },
  inputDisabled: {
    color: theme.colors.colorDisabled,
    borderColor: theme.colors.borderDisabled,
  },
  inputSuccess: { borderColor: theme.colors.borderSuccess },
  inputWarning: { borderColor: theme.colors.borderWarning },
  inputError: { borderColor: theme.colors.borderError },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, InputStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<InputStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, InputStyles>>
