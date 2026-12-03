import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarMarksStyles: () => {
  marks: { view: ViewStyle }
} = makeStyle((theme) => ({
  marks: {
    view: { width: "100%", height: theme.fonts.fontSizeBase * 1.5 },
  },
}))
