import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type FabStyles = {
  base: {
    view: ViewStyle
    icon: ViewStyle
    label: ViewStyle
    labelContent: ViewStyle
    measure: ViewStyle
    fixedLayer: ViewStyle
    text: TextStyle
  }
  state: { pressed: ViewStyle; disabled: ViewStyle; disabledText: TextStyle }
}

export const useFabStyles: () => FabStyles = makeStyle((theme) => ({
  base: {
    view: {
      // Hugs its content instead of stretching across a column parent.
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      minWidth: theme.iconSizes.iconSizeMd + theme.spacings.spacingSm * 2,
      height: theme.iconSizes.iconSizeMd + theme.spacings.spacingSm * 2,
      padding: theme.spacings.spacingSm,
      borderRadius: theme.radius.radiusMd,
      backgroundColor: theme.colors.backgroundSecondary,
      boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
    },
    icon: {
      width: theme.iconSizes.iconSizeMd,
      height: theme.iconSizes.iconSizeMd,
      alignItems: "center",
      justifyContent: "center",
    },
    // Clips the label while its width is animated.
    label: { alignSelf: "stretch", overflow: "hidden" },
    labelContent: {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      justifyContent: "center",
      paddingLeft: theme.spacings.spacingSm,
    },
    // Off-screen copy of the label that gives its natural width.
    measure: {
      position: "absolute",
      flexDirection: "row",
      opacity: 0,
    },
    // Covers the screen from the portal host without catching touches.
    fixedLayer: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
    text: {
      color: theme.colors.colorInverse,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(
        theme.fonts.fontWeightSemibold
      ) as TextStyle["fontWeight"],
    },
  },
  state: {
    pressed: { backgroundColor: theme.colors.backgroundSecondaryPressed },
    disabled: {
      backgroundColor: theme.colors.backgroundField,
      boxShadow: `inset 0px 0px 0px ${theme.borderWidths.borderWidthSm}px ${theme.colors.borderDisabled}`,
    },
    disabledText: { color: theme.colors.colorDisabled },
  },
}))
