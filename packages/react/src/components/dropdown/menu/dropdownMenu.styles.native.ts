import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DropdownMenuStyles = { menuView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DropdownMenuStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DropdownMenuStyles>({
            menuView: {
              padding: theme.spacings.spacingXs,
              borderRadius: theme.radius.radiusMd,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DropdownMenuStyles>>
