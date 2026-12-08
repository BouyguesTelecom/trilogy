import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DrawerHeaderFixedStyles = { baseView: ViewStyle }

export const styles: DrawerHeaderFixedStyles = StyleSheet.create({
  baseView: {
    flexDirection: "row",
    flexWrap: "wrap",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "space-between",
  },
})

type DrawerHeaderStyles = { baseView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DrawerHeaderStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DrawerHeaderStyles>({
            baseView: {
              gap: theme.spacings.spacingMd,
              padding: theme.spacings.spacingMd,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DrawerHeaderStyles>>
