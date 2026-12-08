import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type ProgressBarMarkThemeStyles = { text: TextStyle }
type ProgressBarMarkFixedStyles = { mark: ViewStyle }

export const styles: ProgressBarMarkFixedStyles = StyleSheet.create({
  mark: { position: "absolute", top: 0 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressBarMarkThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressBarMarkThemeStyles>({
            text: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressBarMarkThemeStyles>>
