import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { ProgressCircleSize } from "../progressCircle.types"

export const useProgressCircleLabelStyles: () => {
  label: { text: TextStyle }
  sizes: Record<ProgressCircleSize, TextStyle>
} = makeStyle((theme) => ({
  label: {
    text: {
      color: theme.colors.colorPrimary,
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontWeight: String(
        theme.fonts.fontWeightRegular
      ) as TextStyle["fontWeight"],
      textAlign: "center",
    },
  },
  sizes: {
    [ProgressCircleSize.small]: { fontSize: theme.fonts.fontSizeXs },
    [ProgressCircleSize.default]: { fontSize: theme.fonts.fontSizeSm },
    [ProgressCircleSize.large]: { fontSize: theme.fonts.fontSizeBase },
  },
}))
