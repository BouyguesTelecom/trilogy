import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useFieldLegendStyles: () => { root: { view: TextStyle } } =
  makeStyle((theme) => ({
    root: {
      view: {
        color: theme.colors.colorPrimary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeBase,
        fontWeight: String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"],
      },
    },
  }))
