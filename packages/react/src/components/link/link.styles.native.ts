import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { TextColor, TextSize } from "../text/text.types"

type LinkFixedStyles = { text: TextStyle }

export const styles: LinkFixedStyles = StyleSheet.create({
  text: { textDecorationLine: "underline" },
})

type LinkStyles = {
  baseText: TextStyle
} & Record<`size${Capitalize<TextSize>}`, TextStyle> &
  Record<`color${Capitalize<TextColor>}`, TextStyle>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

// Without size the font comes from the surrounding Text, so a link sits inside a text.
export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, LinkStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        const sizes: Record<TextSize, TextStyle> = {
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
        }
        const colorStyles: Record<TextColor, TextStyle> = {
          [TextColor.primary]: { color: theme.colors.colorPrimary },
          [TextColor.secondary]: { color: theme.colors.colorSecondary },
          [TextColor.information]: { color: theme.colors.colorInformation },
          [TextColor.accent]: { color: theme.colors.colorAccent },
          [TextColor.success]: { color: theme.colors.colorSuccess },
          [TextColor.warning]: { color: theme.colors.colorWarning },
          [TextColor.error]: { color: theme.colors.colorError },
          [TextColor.brand]: { color: theme.colors.colorBrand },
          [TextColor.inverse]: { color: theme.colors.colorInverse },
        }
        return [
          mode,
          StyleSheet.create<LinkStyles>({
            baseText: { color: theme.colors.colorPrimary },
            ...(Object.fromEntries(
              Object.entries(sizes).map(([size, style]) => [
                `size${capitalize(size)}`,
                style,
              ])
            ) as Record<`size${Capitalize<TextSize>}`, TextStyle>),
            ...(Object.fromEntries(
              Object.entries(colorStyles).map(([color, style]) => [
                `color${capitalize(color)}`,
                style,
              ])
            ) as Record<`color${Capitalize<TextColor>}`, TextStyle>),
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, LinkStyles>>
