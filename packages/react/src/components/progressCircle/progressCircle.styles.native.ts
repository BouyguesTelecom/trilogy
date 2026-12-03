import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressCircleStyles: () => { root: { view: ViewStyle } } =
  makeStyle(() => ({
    root: { view: { alignSelf: "flex-start", flexShrink: 0 } },
  }))
