import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type FabStyles = {
  baseView: ViewStyle
  baseIcon: ViewStyle
  baseLabelContent: ViewStyle
  baseText: TextStyle
  pressed: ViewStyle
  disabled: ViewStyle
  disabledText: TextStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): FabStyles => ({
  baseView: {
    minWidth: theme.iconSizes.iconSizeMd + theme.spacings.spacingSm * 2,
    height: theme.iconSizes.iconSizeMd + theme.spacings.spacingSm * 2,
    padding: theme.spacings.spacingSm,
    borderRadius: theme.radius.radiusMd,
    backgroundColor: theme.colors.backgroundSecondary,
  },
  baseIcon: {
    width: theme.iconSizes.iconSizeMd,
    height: theme.iconSizes.iconSizeMd,
  },
  baseLabelContent: { paddingLeft: theme.spacings.spacingSm },
  baseText: {
    color: theme.colors.colorInverse,
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
    fontWeight: String(
      theme.fonts.fontWeightSemibold
    ) as TextStyle["fontWeight"],
  },
  pressed: { backgroundColor: theme.colors.backgroundSecondaryPressed },
  disabled: {
    backgroundColor: theme.colors.backgroundField,
    boxShadow: `inset 0px 0px 0px ${theme.borderWidths.borderWidthSm}px ${theme.colors.borderDisabled}`,
  },
  disabledText: { color: theme.colors.colorDisabled },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, FabStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<FabStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, FabStyles>>
