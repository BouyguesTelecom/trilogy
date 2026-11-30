import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownMenuStyles: () => { base: { view: ViewStyle } } =
  makeStyle((theme) => ({
    base: {
      view: {
        position: "absolute",
        top: "100%",
        left: 0,
        zIndex: 2,
        minWidth: 200,
        padding: theme.spacings.spacingXs,
        borderRadius: theme.radius.radiusMd,
        backgroundColor: theme.colors.backgroundPrimary,
        boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
      },
    },
  }))
