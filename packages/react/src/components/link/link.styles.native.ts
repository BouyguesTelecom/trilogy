import type { TextStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor, TextSize } from "../text/text.types"

type LinkStyles = {
  base: { text: TextStyle }
  sizes: Record<TextSize, TextStyle>
  colors: Record<TextColor, TextStyle>
}

// Without size the font comes from the surrounding Text, so a link sits inside a text.
export const useLinkStyles: () => LinkStyles = makeStyle((theme) => ({
  base: {
    text: {
      color: theme.colors.colorPrimary,
      textDecorationLine: "underline",
    },
  },
  sizes: {
    [TextSize.xs]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXs,
    },
    [TextSize.sm]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeSm,
    },
    [TextSize.base]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeBase,
    },
    [TextSize.md]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeMd,
    },
    [TextSize.lg]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeLg,
    },
    [TextSize.xl]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXl,
    },
    [TextSize.xxl]: {
      fontFamily: theme.fonts.fontFamilyPrimary,
      fontSize: theme.fonts.fontSizeXxl,
    },
    [TextSize.xxxl]: {
      fontFamily: theme.fonts.fontFamilySecondary,
      fontSize: theme.fonts.fontSizeXxxl,
    },
    [TextSize.xxxxl]: {
      fontFamily: theme.fonts.fontFamilySecondary,
      fontSize: theme.fonts.fontSizeXxxxl,
    },
  },
  colors: {
    [TextColor.primary]: { color: theme.colors.colorPrimary },
    [TextColor.secondary]: { color: theme.colors.colorSecondary },
    [TextColor.information]: { color: theme.colors.colorInformation },
    [TextColor.accent]: { color: theme.colors.colorAccent },
    [TextColor.success]: { color: theme.colors.colorSuccess },
    [TextColor.warning]: { color: theme.colors.colorWarning },
    [TextColor.error]: { color: theme.colors.colorError },
    [TextColor.brand]: { color: theme.colors.colorBrand },
    [TextColor.inverse]: { color: theme.colors.colorInverse },
  },
}))
