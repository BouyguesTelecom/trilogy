import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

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

type PriceStyles = Record<string, ViewStyle | TextStyle>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, PriceStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, modeColors]) => {
        const theme = { ...modes, colors: modeColors } as ActiveTrilogyTheme
        const fontSizes: Record<FontToken, number> = {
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
        const font = (token: FontToken, bold: boolean): TextStyle => ({
          fontFamily:
            bold && (token === "xxxl" || token === "xxxxl")
              ? theme.fonts.fontFamilySecondary
              : theme.fonts.fontFamilyPrimary,
          fontSize: fontSizes[token],
          fontWeight: String(
            bold ? theme.fonts.fontWeightBold : theme.fonts.fontWeightRegular
          ) as TextStyle["fontWeight"],
        })
        const styleRules: PriceStyles = {
          container: { gap: theme.spacings.spacingXxs },
          row: { gap: theme.spacings.spacingSm },
          inlineRow: { gap: theme.spacings.spacingSm },
          group: { gap: theme.spacings.spacingXxs },
          side: { gap: theme.spacings.spacingXxs },
          top: { gap: theme.spacings.spacingXxs },
        }
        const sizes = Object.values(PriceSize)
        for (const size of sizes) {
          const suffixToken = TOKENS[size].suffix
          const oldToken = TOKENS[size].old
          const oldSuffixToken = TOKENS[size].oldSuffix
          const suffix = capitalize(size)
          Object.assign(styleRules, {
            [`amount${suffix}`]: font(size, true),
            [`suffix${suffix}`]: font(suffixToken, true),
            [`period${suffix}`]: font(suffixToken, false),
            [`inlinePeriod${suffix}`]: font(size, false),
            [`old${suffix}`]: font(oldToken, true),
            [`oldSuffix${suffix}`]: font(oldSuffixToken, true),
            [`oldPeriod${suffix}`]: font(oldSuffixToken, false),
            [`inlineOldPeriod${suffix}`]: font(oldToken, false),
            [`label${suffix}`]: font(TOKENS[size].label, false),
          })
        }
        const colorTokens: Record<TextColor, string> = {
          [TextColor.primary]: theme.colors.colorPrimary,
          [TextColor.secondary]: theme.colors.colorSecondary,
          [TextColor.information]: theme.colors.colorInformation,
          [TextColor.accent]: theme.colors.colorAccent,
          [TextColor.success]: theme.colors.colorSuccess,
          [TextColor.warning]: theme.colors.colorWarning,
          [TextColor.error]: theme.colors.colorError,
          [TextColor.brand]: theme.colors.colorBrand,
          [TextColor.inverse]: theme.colors.colorInverse,
        }
        for (const [color, value] of Object.entries(colorTokens)) {
          const suffix = capitalize(color)
          const muted =
            color === TextColor.inverse ? value : theme.colors.colorSecondary
          Object.assign(styleRules, {
            [`strike${suffix}`]: {
              height: theme.borderWidths.borderWidthSm,
              backgroundColor: muted,
            },
            [`colors${suffix}`]: { color: value },
            [`muted${suffix}`]: { color: muted },
          })
        }
        return [mode, StyleSheet.create<PriceStyles>(styleRules)]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, PriceStyles>>
