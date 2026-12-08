import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ProgressBarMarksThemeStyles = { view: ViewStyle }
type ProgressBarMarksFixedStyles = { view: ViewStyle }

export const styles: ProgressBarMarksFixedStyles = StyleSheet.create({
  view: { width: "100%" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressBarMarksThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressBarMarksThemeStyles>({
            view: { height: theme.fonts.fontSizeBase * 1.5 },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressBarMarksThemeStyles>>
