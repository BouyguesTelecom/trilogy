import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarValueStyles: () => {
  value: { text: TextStyle }
} = makeStyle((theme) => ({
  value: {
    text: {
      marginLeft: "auto",
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    },
  },
}))
