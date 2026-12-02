import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const usePopoverStyles: () => { root: { view: ViewStyle } } = makeStyle(
  () => ({
    root: {
      view: { alignSelf: "flex-start", position: "relative", zIndex: 1 },
    },
  })
)
