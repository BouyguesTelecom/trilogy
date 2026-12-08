import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type ModalCloseFixedStyles = { view: ViewStyle }

export const styles: ModalCloseFixedStyles = StyleSheet.create({
  view: { alignItems: "flex-end", justifyContent: "center", flexShrink: 0 },
})

type ModalCloseThemeStyles = {
  view: ViewStyle
  text: TextStyle
  icon: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ModalCloseThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ModalCloseThemeStyles>({
            view: {
              minWidth: theme.sizes.sizeMd,
              minHeight: theme.sizes.sizeMd,
            },
            text: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
            icon: { fontSize: theme.fonts.fontSizeXxl },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ModalCloseThemeStyles>>
