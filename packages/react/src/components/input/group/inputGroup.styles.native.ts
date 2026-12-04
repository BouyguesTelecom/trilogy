import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = {
  root: Record<
    "base" | "focused" | "disabled" | "success" | "warning" | "error",
    ViewStyle
  >
}
export const useInputGroupStyles: () => Styles = makeStyle((theme) => ({
  root: {
    base: {
      flexDirection: "row",
      alignItems: "center",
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
}))
