import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type Styles = { root: { view: ViewStyle } }

export const useInputRulesStyles: () => Styles = makeStyle((theme) => ({
  root: {
    view: {
      alignSelf: "stretch",
      width: "100%",
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: theme.spacings.spacingXxs,
    },
  },
}))
