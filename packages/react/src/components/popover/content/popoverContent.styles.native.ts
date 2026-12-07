import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type PopoverContentThemeStyles = { content: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, PopoverContentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<PopoverContentThemeStyles>({
            content: {
              padding: theme.spacings.spacingMd,
              borderRadius: theme.radius.radiusMd,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, PopoverContentThemeStyles>>
