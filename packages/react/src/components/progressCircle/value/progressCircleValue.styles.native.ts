import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { ProgressCircleSize } from "../progressCircle.types"

type ProgressCircleValueThemeStyles = {
  value: TextStyle
} & Record<ProgressCircleSize, TextStyle>
type ProgressCircleValueFixedStyles = { value: TextStyle }

export const styles: ProgressCircleValueFixedStyles = StyleSheet.create({
  value: { textAlign: "center" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressCircleValueThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressCircleValueThemeStyles>({
            value: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            [ProgressCircleSize.small]: {
              fontSize: theme.fonts.fontSizeBase,
            },
            [ProgressCircleSize.default]: {
              fontSize: theme.fonts.fontSizeLg,
            },
            [ProgressCircleSize.large]: {
              fontSize: theme.fonts.fontSizeXxl,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressCircleValueThemeStyles>>
