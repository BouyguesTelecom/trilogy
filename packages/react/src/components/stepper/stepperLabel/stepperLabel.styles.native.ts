import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useStepperLabelStyles: () => { text: { view: TextStyle } } =
  makeStyle((theme) => ({
    text: {
      view: {
        color: theme.colors.colorSecondary,
        fontFamily: theme.fonts.fontFamilyPrimary,
        fontSize: theme.fonts.fontSizeSm,
        fontWeight: String(
          theme.fonts.fontWeightRegular
        ) as TextStyle["fontWeight"],
      },
    },
  }))
