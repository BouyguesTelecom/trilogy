import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = { root: { view: ViewStyle } }

export const useInputSecurityStyles: () => Styles = makeStyle((theme) => ({
  root: {
    view: {
      alignSelf: "stretch",
      width: "100%",
      gap: theme.spacings.spacingXs,
    },
  },
}))
