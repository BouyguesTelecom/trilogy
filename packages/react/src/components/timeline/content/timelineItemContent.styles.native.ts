import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type TimelineItemContentThemeStyles = { root: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TimelineItemContentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TimelineItemContentThemeStyles>({
            root: { gap: theme.spacings.spacingXs },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TimelineItemContentThemeStyles>>
