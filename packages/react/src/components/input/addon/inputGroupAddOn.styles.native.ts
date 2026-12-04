import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = { root: { view: ViewStyle } }
export const useInputGroupAddOnStyles: () => Styles = makeStyle((theme) => ({
  root: {
    view: {
      paddingHorizontal: theme.spacings.spacingXs,
      justifyContent: "center",
      alignItems: "center",
    },
  },
}))
