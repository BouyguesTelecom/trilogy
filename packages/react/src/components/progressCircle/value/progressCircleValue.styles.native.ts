import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { ProgressCircleSize } from "../progressCircle.types"

export const useProgressCircleValueStyles: () => {
  value: { text: TextStyle }
  sizes: Record<ProgressCircleSize, TextStyle>
} = makeStyle((theme) => ({
  value: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
      textAlign: "center",
    },
  },
  sizes: {
    [ProgressCircleSize.small]: { fontSize: theme.fonts.fontSizeBase },
    [ProgressCircleSize.default]: { fontSize: theme.fonts.fontSizeLg },
    [ProgressCircleSize.large]: { fontSize: theme.fonts.fontSizeXxl },
  },
}))
