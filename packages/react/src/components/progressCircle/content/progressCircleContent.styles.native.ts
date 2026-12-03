import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressCircleContentStyles: () => {
  content: { view: ViewStyle }
} = makeStyle(() => ({
  content: {
    view: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      alignItems: "center",
      justifyContent: "center",
    },
  },
}))
