import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DrawerFooterFixedStyles = { baseView: ViewStyle }

export const styles: DrawerFooterFixedStyles = StyleSheet.create({
  baseView: { marginTop: "auto", flexShrink: 0 },
})

type DrawerFooterStyles = { baseView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DrawerFooterStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DrawerFooterStyles>({
            baseView: {
              gap: theme.spacings.spacingMd,
              padding: theme.spacings.spacingMd,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DrawerFooterStyles>>
