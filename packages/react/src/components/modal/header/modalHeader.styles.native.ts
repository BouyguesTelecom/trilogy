import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useModalHeaderStyles: () => { base: { view: ViewStyle } } =
  makeStyle((theme) => ({
    base: {
      view: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: theme.spacings.spacingMd,
        padding: theme.spacings.spacingMd,
      },
    },
  }))
