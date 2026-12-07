import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useModalFooterStyles: () => { base: { view: ViewStyle } } =
  makeStyle((theme) => ({
    base: {
      view: {
        gap: theme.spacings.spacingMd,
        padding: theme.spacings.spacingMd,
      },
    },
  }))
