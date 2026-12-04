import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = {
  container: { view: ViewStyle }
  control: Record<
    "base" | "focused" | "disabled" | "success" | "warning" | "error",
    ViewStyle
  >
  addOn: { view: ViewStyle; text: TextStyle }
  sample: { text: TextStyle }
  help: Record<
    "default" | "success" | "warning" | "error" | "disabled",
    TextStyle
  >
  required: { text: TextStyle }
  input: Record<
    "base" | "addOn" | "focused" | "disabled" | "success" | "warning" | "error",
    TextStyle
  >
}

export const useInputStyles: () => Styles = makeStyle((theme) => ({
  container: {
    view: { alignSelf: "stretch", gap: theme.spacings.spacingXxs },
  },
  control: {
    base: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: theme.sizes.sizeMd,
      borderWidth: theme.borderWidths.borderWidthSm,
      borderColor: theme.colors.borderMainHover,
      borderRadius: theme.radius.radiusSm,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    focused: {
      outlineWidth: theme.borderWidths.borderWidthMd,
      outlineColor: theme.colors.borderMainHover,
      outlineStyle: "solid",
      outlineOffset: 0,
    },
    disabled: { borderColor: theme.colors.borderDisabled },
    success: { borderColor: theme.colors.borderSuccess },
    warning: { borderColor: theme.colors.borderWarning },
    error: { borderColor: theme.colors.borderError },
  },
  addOn: {
    view: {
      paddingHorizontal: theme.spacings.spacingXs,
      justifyContent: "center",
      alignItems: "center",
    },
    text: {
      color: theme.colors.colorSecondary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
  },
  sample: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
  },
  help: {
    default: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    success: {
      color: theme.colors.colorSuccess,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    warning: {
      color: theme.colors.colorWarning,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    error: {
      color: theme.colors.colorError,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    disabled: {
      color: theme.colors.colorDisabled,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
  },
  required: { text: { color: theme.colors.colorAccent } },
  input: {
    base: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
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
    addOn: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
      borderWidth: 0,
      backgroundColor: theme.colors.backgroundTransparent,
    },
    focused: {
      outlineWidth: theme.borderWidths.borderWidthMd,
      outlineColor: theme.colors.borderMainHover,
      outlineStyle: "solid",
      outlineOffset: 0,
    },
    disabled: {
      color: theme.colors.colorDisabled,
      borderColor: theme.colors.borderDisabled,
    },
    success: { borderColor: theme.colors.borderSuccess },
    warning: { borderColor: theme.colors.borderWarning },
    error: { borderColor: theme.colors.borderError },
  },
}))
