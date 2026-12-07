import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { TextColor, TextFontWeight, TextSize } from "./text.types"

type TextStyles = Record<string, TextStyle>

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TextStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TextStyles>({
            [`size_${TextSize.xs}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeXs,
            },
            [`size_${TextSize.sm}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
            },
            [`size_${TextSize.base}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
            [`size_${TextSize.md}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeMd,
            },
            [`size_${TextSize.lg}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeLg,
            },
            [`size_${TextSize.xl}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeXl,
            },
            [`size_${TextSize.xxl}`]: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeXxl,
            },
            [`size_${TextSize.xxxl}`]: {
              fontFamily: theme.fonts.fontFamilySecondary,
              fontSize: theme.fonts.fontSizeXxxl,
            },
            [`size_${TextSize.xxxxl}`]: {
              fontFamily: theme.fonts.fontFamilySecondary,
              fontSize: theme.fonts.fontSizeXxxxl,
            },
            [`color_${TextColor.primary}`]: {
              color: theme.colors.colorPrimary,
            },
            [`color_${TextColor.secondary}`]: {
              color: theme.colors.colorSecondary,
            },
            [`color_${TextColor.information}`]: {
              color: theme.colors.colorInformation,
            },
            [`color_${TextColor.accent}`]: { color: theme.colors.colorAccent },
            [`color_${TextColor.success}`]: {
              color: theme.colors.colorSuccess,
            },
            [`color_${TextColor.warning}`]: {
              color: theme.colors.colorWarning,
            },
            [`color_${TextColor.error}`]: { color: theme.colors.colorError },
            [`color_${TextColor.brand}`]: { color: theme.colors.colorBrand },
            [`color_${TextColor.inverse}`]: {
              color: theme.colors.colorInverse,
            },
            [`weight_${TextFontWeight.regular}`]: {
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
            [`weight_${TextFontWeight.medium}`]: {
              fontWeight: String(
                theme.fonts.fontWeightMedium
              ) as TextStyle["fontWeight"],
            },
            [`weight_${TextFontWeight.semibold}`]: {
              fontWeight: String(
                theme.fonts.fontWeightSemibold
              ) as TextStyle["fontWeight"],
            },
            [`weight_${TextFontWeight.bold}`]: {
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TextStyles>>
