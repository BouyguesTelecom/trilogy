import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ProgressBarThemeStyles = { root: ViewStyle }
type ProgressBarFixedStyles = { root: ViewStyle }

export const styles: ProgressBarFixedStyles = StyleSheet.create({
  root: {
    alignSelf: "stretch",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressBarThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressBarThemeStyles>({
            root: {
              columnGap: theme.spacings.spacingXs,
              rowGap: theme.spacings.spacingXs,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressBarThemeStyles>>
