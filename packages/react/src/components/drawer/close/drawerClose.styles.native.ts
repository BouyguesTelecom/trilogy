import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type DrawerCloseFixedStyles = { baseView: ViewStyle }

export const styles: DrawerCloseFixedStyles = StyleSheet.create({
  baseView: {
    alignItems: "flex-end",
    justifyContent: "center",
    flexShrink: 0,
  },
})

type DrawerCloseStyles = {
  baseView: ViewStyle
  baseText: TextStyle
  iconText: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DrawerCloseStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DrawerCloseStyles>({
            baseView: {
              minWidth: theme.sizes.sizeMd,
              minHeight: theme.sizes.sizeMd,
            },
            baseText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
            iconText: { fontSize: theme.fonts.fontSizeXxl },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DrawerCloseStyles>>
