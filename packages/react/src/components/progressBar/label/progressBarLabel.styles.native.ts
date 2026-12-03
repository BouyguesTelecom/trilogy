import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarLabelStyles: () => {
  label: { text: TextStyle }
} = makeStyle((theme) => ({
  label: {
    text: {
      flexShrink: 1,
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(
        theme.fonts.fontWeightRegular
      ) as TextStyle["fontWeight"],
    },
  },
}))
