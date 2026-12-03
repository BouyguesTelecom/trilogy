import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarItemsStyles: () => {
  items: { track: ViewStyle; fill: ViewStyle }
} = makeStyle((theme) => ({
  items: {
    track: {
      width: "100%",
      height: theme.spacings.spacingXs,
      overflow: "hidden",
      borderRadius: theme.radius.radiusFull,
      backgroundColor: theme.colors.borderPrimary,
    },
    fill: { flexDirection: "row", height: "100%" },
  },
}))
