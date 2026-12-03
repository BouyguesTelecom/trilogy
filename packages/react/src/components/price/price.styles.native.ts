import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor } from "../text/text.types"
import { PriceSize } from "./price.types"

type FontToken =
  "xs" | "sm" | "base" | "md" | "lg" | "xl" | "xxl" | "xxxl" | "xxxxl"

// Font tokens per size, the same as the Web styles.
const TOKENS: Record<
  PriceSize,
  { suffix: FontToken; old: FontToken; oldSuffix: FontToken; label: FontToken }
> = {
  [PriceSize.base]: { suffix: "xs", old: "xs", oldSuffix: "xs", label: "sm" },
  [PriceSize.md]: { suffix: "xs", old: "sm", oldSuffix: "xs", label: "sm" },
  [PriceSize.lg]: { suffix: "sm", old: "base", oldSuffix: "xs", label: "sm" },
  [PriceSize.xl]: { suffix: "sm", old: "base", oldSuffix: "xs", label: "sm" },
  [PriceSize.xxl]: {
    suffix: "base",
    old: "md",
    oldSuffix: "xs",
    label: "base",
  },
  [PriceSize.xxxl]: { suffix: "md", old: "xl", oldSuffix: "sm", label: "md" },
  [PriceSize.xxxxl]: {
    suffix: "lg",
    old: "xxl",
    oldSuffix: "base",
    label: "lg",
  },
}

type PriceStyles = {
  base: {
    container: ViewStyle
    row: ViewStyle
    inlineRow: ViewStyle
    group: ViewStyle
    side: ViewStyle
    top: ViewStyle
  }
  // Number, cents and mention (bold) at the size of the amount.
  amount: Record<PriceSize, TextStyle>
  // Cents and mention (bold) next to the amount.
  suffix: Record<PriceSize, TextStyle>
  // Period (regular) next to the amount.
  period: Record<PriceSize, TextStyle>
  // Period (regular) at the size of the amount, inline variant.
  inlinePeriod: Record<PriceSize, TextStyle>
  // Old amount.
  old: Record<PriceSize, TextStyle>
  oldSuffix: Record<PriceSize, TextStyle>
  oldPeriod: Record<PriceSize, TextStyle>
  inlineOldPeriod: Record<PriceSize, TextStyle>
  label: Record<PriceSize, TextStyle>
  // Diagonal line over the old amount.
  strike: Record<TextColor, ViewStyle>
  colors: Record<TextColor, TextStyle>
  muted: Record<TextColor, TextStyle>
}

export const usePriceStyles: () => PriceStyles = makeStyle((theme) => {
  const sizes = Object.values(PriceSize)
  const sizeKey: Record<FontToken, number> = {
    xs: theme.fonts.fontSizeXs,
    sm: theme.fonts.fontSizeSm,
    base: theme.fonts.fontSizeBase,
    md: theme.fonts.fontSizeMd,
    lg: theme.fonts.fontSizeLg,
    xl: theme.fonts.fontSizeXl,
    xxl: theme.fonts.fontSizeXxl,
    xxxl: theme.fonts.fontSizeXxxl,
    xxxxl: theme.fonts.fontSizeXxxxl,
  }
  // The bold numbers use the secondary family from xxxl.
  const font = (token: FontToken, bold: boolean): TextStyle => ({
    fontFamily:
      bold && (token === "xxxl" || token === "xxxxl")
        ? theme.fonts.fontFamilySecondary
        : theme.fonts.fontFamilyPrimary,
    fontSize: sizeKey[token],
    fontWeight: String(
      bold ? theme.fonts.fontWeightBold : theme.fonts.fontWeightRegular
    ) as TextStyle["fontWeight"],
  })
  const forSizes = (
    build: (size: PriceSize) => TextStyle
  ): Record<PriceSize, TextStyle> =>
    Object.fromEntries(sizes.map((size) => [size, build(size)])) as Record<
      PriceSize,
      TextStyle
    >
  const colorStyles = (muted: boolean): Record<TextColor, TextStyle> => ({
    [TextColor.primary]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorPrimary,
    },
    [TextColor.secondary]: { color: theme.colors.colorSecondary },
    [TextColor.information]: {
      color: muted
        ? theme.colors.colorSecondary
        : theme.colors.colorInformation,
    },
    [TextColor.accent]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorAccent,
    },
    [TextColor.success]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorSuccess,
    },
    [TextColor.warning]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorWarning,
    },
    [TextColor.error]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorError,
    },
    [TextColor.brand]: {
      color: muted ? theme.colors.colorSecondary : theme.colors.colorBrand,
    },
    [TextColor.inverse]: { color: theme.colors.colorInverse },
  })

  return {
    base: {
      container: { alignItems: "flex-start", gap: theme.spacings.spacingXxs },
      row: {
        flexDirection: "row",
        alignItems: "flex-end",
        gap: theme.spacings.spacingSm,
      },
      inlineRow: {
        flexDirection: "row",
        alignItems: "baseline",
        gap: theme.spacings.spacingSm,
      },
      group: {
        flexDirection: "row",
        alignItems: "stretch",
        gap: theme.spacings.spacingXxs,
      },
      side: { flexDirection: "column", justifyContent: "space-between" },
      top: { flexDirection: "row", gap: theme.spacings.spacingXxs },
    },
    amount: forSizes((size) => ({
      ...font(size, true),
      alignSelf: "flex-end",
    })),
    suffix: forSizes((size) => font(TOKENS[size].suffix, true)),
    period: forSizes((size) => font(TOKENS[size].suffix, false)),
    inlinePeriod: forSizes((size) => font(size, false)),
    old: forSizes((size) => ({
      ...font(TOKENS[size].old, true),
      alignSelf: "flex-end",
    })),
    oldSuffix: forSizes((size) => ({
      ...font(TOKENS[size].oldSuffix, true),
    })),
    oldPeriod: forSizes((size) => font(TOKENS[size].oldSuffix, false)),
    inlineOldPeriod: forSizes((size) => font(TOKENS[size].old, false)),
    label: forSizes((size) => font(TOKENS[size].label, false)),
    strike: Object.fromEntries(
      Object.entries(colorStyles(true)).map(([color, { color: value }]) => [
        color,
        { height: theme.borderWidths.borderWidthSm, backgroundColor: value },
      ])
    ) as Record<TextColor, ViewStyle>,
    colors: colorStyles(false),
    muted: colorStyles(true),
  }
})
