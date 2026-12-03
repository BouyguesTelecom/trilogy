import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarStyles: () => { root: { view: ViewStyle } } =
  makeStyle((theme) => ({
    root: {
      view: {
        alignSelf: "stretch",
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        columnGap: theme.spacings.spacingXs,
        rowGap: theme.spacings.spacingXs,
      },
    },
  }))
