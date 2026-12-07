import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { TitleColor, TitleFontWeight, TitleSize } from "./title.types"

type TitleStyles = Record<string, TextStyle>

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TitleStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        const semibold = String(
          theme.fonts.fontWeightSemibold
        ) as TextStyle["fontWeight"]
        const medium = String(
          theme.fonts.fontWeightMedium
        ) as TextStyle["fontWeight"]
        const fontFamily = theme.fonts.fontFamilyPrimary
        return [
          mode,
          StyleSheet.create<TitleStyles>({
            [`size_${TitleSize.xs}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeXs,
              fontWeight: semibold,
            },
            [`size_${TitleSize.sm}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeSm,
              fontWeight: semibold,
            },
            [`size_${TitleSize.base}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: semibold,
            },
            [`size_${TitleSize.md}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeMd,
              fontWeight: semibold,
            },
            [`size_${TitleSize.lg}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeLg,
              fontWeight: semibold,
            },
            [`size_${TitleSize.xl}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeXl,
              fontWeight: semibold,
            },
            [`size_${TitleSize.xxl}`]: {
              fontFamily,
              fontSize: theme.fonts.fontSizeXxl,
              fontWeight: semibold,
            },
            [`size_${TitleSize.xxxl}`]: {
              fontFamily: theme.fonts.fontFamilySecondary,
              fontSize: theme.fonts.fontSizeXxxl,
              fontWeight: medium,
            },
            [`size_${TitleSize.xxxxl}`]: {
              fontFamily: theme.fonts.fontFamilySecondary,
              fontSize: theme.fonts.fontSizeXxxxl,
              fontWeight: medium,
            },
            [`color_${TitleColor.primary}`]: {
              color: theme.colors.colorPrimary,
            },
            [`color_${TitleColor.secondary}`]: {
              color: theme.colors.colorSecondary,
            },
            [`color_${TitleColor.information}`]: {
              color: theme.colors.colorInformation,
            },
            [`color_${TitleColor.accent}`]: { color: theme.colors.colorAccent },
            [`color_${TitleColor.success}`]: {
              color: theme.colors.colorSuccess,
            },
            [`color_${TitleColor.warning}`]: {
              color: theme.colors.colorWarning,
            },
            [`color_${TitleColor.error}`]: { color: theme.colors.colorError },
            [`color_${TitleColor.brand}`]: { color: theme.colors.colorBrand },
            [`color_${TitleColor.inverse}`]: {
              color: theme.colors.colorInverse,
            },
            [`weight_${TitleFontWeight.regular}`]: {
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
            [`weight_${TitleFontWeight.medium}`]: { fontWeight: medium },
            [`weight_${TitleFontWeight.semibold}`]: { fontWeight: semibold },
            [`weight_${TitleFontWeight.bold}`]: {
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TitleStyles>>
