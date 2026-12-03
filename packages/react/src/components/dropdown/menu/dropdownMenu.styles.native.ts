import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownMenuStyles: () => {
  overlay: { view: ViewStyle }
  backdrop: { view: ViewStyle }
  menu: { view: ViewStyle }
} = makeStyle((theme) => ({
  overlay: {
    view: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  },
  backdrop: {
    view: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },
  },
  menu: {
    view: {
      position: "absolute",
      alignSelf: "flex-start",
      minWidth: 200,
      padding: theme.spacings.spacingXs,
      borderRadius: theme.radius.radiusMd,
      backgroundColor: theme.colors.backgroundPrimary,
      boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
      elevation: 8,
      flexGrow: 0,
      flexShrink: 1,
    },
  },
}))
