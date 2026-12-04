import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { LabelSize } from "./label.types"

type LabelStyles = {
  text: { view: TextStyle }
  sizes: Record<LabelSize, TextStyle>
}

export const useLabelStyles: () => LabelStyles = makeStyle((theme) => ({
  text: {
    view: {
      color: theme.colors.colorPrimary,
      fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
    },
  },
  sizes: {
    [LabelSize.xs]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXs,
    },
    [LabelSize.sm]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    [LabelSize.base]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
    [LabelSize.md]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeMd,
    },
    [LabelSize.lg]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeLg,
    },
    [LabelSize.xl]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXl,
    },
    [LabelSize.xxl]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXxl,
    },
    [LabelSize.xxxl]: {
      fontFamily: theme.fonts.fontFamilySecondary,
      fontSize: theme.fonts.fontSizeXxxl,
    },
    [LabelSize.xxxxl]: {
      fontFamily: theme.fonts.fontFamilySecondary,
      fontSize: theme.fonts.fontSizeXxxxl,
    },
  },
}))
