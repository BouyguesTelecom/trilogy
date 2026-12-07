import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useModalBodyStyles: () => { base: { view: ViewStyle } } =
  makeStyle((theme) => ({
    base: {
      view: {
        padding: theme.spacings.spacingMd,
        backgroundColor: theme.colors.backgroundPrimary,
      },
    },
  }))
