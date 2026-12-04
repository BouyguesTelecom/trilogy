import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = {
  container: { view: ViewStyle; grouped: ViewStyle }
  required: { text: TextStyle }
  input: Record<
    | "base"
    | "grouped"
    | "focused"
    | "disabled"
    | "success"
    | "warning"
    | "error",
    TextStyle
  >
}

export const useInputStyles: () => Styles = makeStyle((theme) => ({
  container: {
    view: { alignSelf: "stretch", gap: theme.spacings.spacingXxs },
    grouped: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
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
    grouped: {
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
