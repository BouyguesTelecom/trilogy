import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useDropdownSeparatorStyles: () => { base: { view: ViewStyle } } =
  makeStyle((theme) => ({
    base: {
      view: {
        height: theme.borderWidths.borderWidthSm,
        backgroundColor: theme.colors.borderPrimary,
      },
    },
  }))
