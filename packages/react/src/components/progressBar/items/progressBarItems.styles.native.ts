import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ProgressBarItemsThemeStyles = { track: ViewStyle }
type ProgressBarItemsFixedStyles = { track: ViewStyle; fill: ViewStyle }

export const styles: ProgressBarItemsFixedStyles = StyleSheet.create({
  track: { width: "100%", overflow: "hidden" },
  fill: { flexDirection: "row", height: "100%" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ProgressBarItemsThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ProgressBarItemsThemeStyles>({
            track: {
              height: theme.spacings.spacingXs,
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.borderPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ProgressBarItemsThemeStyles>>
