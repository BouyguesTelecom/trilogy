import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { LabelSize } from "./label.types"

type LabelStyles = { text: TextStyle } & Record<
  `size${Capitalize<LabelSize>}`,
  TextStyle
>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, LabelStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<LabelStyles>({
            text: {
              color: theme.colors.colorPrimary,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            ...(Object.fromEntries(
              Object.entries({
                [LabelSize.xs]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeXs,
                ],
                [LabelSize.sm]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeSm,
                ],
                [LabelSize.base]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeBase,
                ],
                [LabelSize.md]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeMd,
                ],
                [LabelSize.lg]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeLg,
                ],
                [LabelSize.xl]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeXl,
                ],
                [LabelSize.xxl]: [
                  theme.fonts.fontFamilyPrimary,
                  theme.fonts.fontSizeXxl,
                ],
                [LabelSize.xxxl]: [
                  theme.fonts.fontFamilySecondary,
                  theme.fonts.fontSizeXxxl,
                ],
                [LabelSize.xxxxl]: [
                  theme.fonts.fontFamilySecondary,
                  theme.fonts.fontSizeXxxxl,
                ],
              }).map(([size, [fontFamily, fontSize]]) => [
                `size${capitalize(size)}`,
                { fontFamily, fontSize },
              ])
            ) as Record<`size${Capitalize<LabelSize>}`, TextStyle>),
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, LabelStyles>>
