import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const usePopoverContentStyles: () => {
  overlay: { view: ViewStyle }
  content: { view: ViewStyle }
} = makeStyle((theme) => ({
  overlay: {
    view: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  },
  content: {
    view: {
      position: "absolute",
      alignSelf: "flex-start",
      padding: theme.spacings.spacingMd,
      borderRadius: theme.radius.radiusMd,
      backgroundColor: theme.colors.backgroundPrimary,
      boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
      elevation: 8,
      flexGrow: 0,
      flexShrink: 1,
    },
  },
}))
