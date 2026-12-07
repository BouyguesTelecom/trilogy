import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = {
  container: { view: ViewStyle }
  control: Record<
    "base" | "focused" | "disabled" | "success" | "warning" | "error",
    ViewStyle
  >
  input: { text: TextStyle; disabled: TextStyle }
  sample: { text: TextStyle }
  help: Record<
    "default" | "success" | "warning" | "error" | "disabled",
    TextStyle
  >
  required: { text: TextStyle }
  counter: { text: TextStyle; disabled: TextStyle }
}

export const useTextareaStyles: () => Styles = makeStyle((theme) => ({
  container: { view: { alignSelf: "stretch", gap: theme.spacings.spacingXxs } },
  control: {
    base: {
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
  input: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      paddingHorizontal: theme.spacings.spacingSm,
      paddingVertical: theme.spacings.spacingXs,
      textAlignVertical: "top",
    },
    disabled: { color: theme.colors.colorDisabled },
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
  counter: {
    text: {
      position: "absolute",
      right: theme.spacings.spacingSm,
      bottom: theme.spacings.spacingXs,
      color: theme.colors.colorSecondary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    disabled: { color: theme.colors.colorDisabled },
  },
}))
