import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle } from "react-native"

import { ProgressCircleSize } from "../progressCircle.types"

type ProgressCircleLabelThemeStyles = {
  label: TextStyle
} & Record<ProgressCircleSize, TextStyle>
type ProgressCircleLabelFixedStyles = { label: TextStyle }

export const styles: ProgressCircleLabelFixedStyles = StyleSheet.create({
  label: { textAlign: "center" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressCircleLabelThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressCircleLabelThemeStyles>({
            label: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
            [ProgressCircleSize.small]: {
              fontSize: theme.fonts.fontSizeXs,
            },
            [ProgressCircleSize.default]: {
              fontSize: theme.fonts.fontSizeSm,
            },
            [ProgressCircleSize.large]: {
              fontSize: theme.fonts.fontSizeBase,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressCircleLabelThemeStyles>>
