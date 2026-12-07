import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DrawerBodyStyles = {
  baseView: ViewStyle
  contentView: ViewStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DrawerBodyStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DrawerBodyStyles>({
            baseView: {
              backgroundColor: theme.colors.backgroundPrimary,
            },
            contentView: { padding: theme.spacings.spacingMd },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DrawerBodyStyles>>
