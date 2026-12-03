import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

export const useProgressBarMarkStyles: () => {
  mark: { view: ViewStyle; text: TextStyle }
} = makeStyle((theme) => ({
  mark: {
    view: { position: "absolute", top: 0 },
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    },
  },
}))
