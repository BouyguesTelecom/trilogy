import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useFieldContentStyles: () => { root: { view: ViewStyle } } =
  makeStyle((theme) => ({
    root: {
      view: { flexShrink: 1, gap: theme.spacings.spacingXxs },
    },
  }))
