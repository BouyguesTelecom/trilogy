import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type ComponentThemeStyles = {
  bodyView: ViewStyle
  bodyText: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ComponentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ComponentThemeStyles>({
            bodyView: {
              paddingHorizontal: theme.spacings.spacingMd,
              paddingBottom: theme.spacings.spacingMd,
            },
            bodyText: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
              color: theme.colors.colorPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = {
  bodyView: ViewStyle
  bodyCollapse: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    // The content is positioned out of flow so its natural height can be measured while the wrapper is collapsed.
    bodyView: {
      position: "absolute",
      left: 0,
      right: 0,
      flexDirection: "column",
    },
    bodyCollapse: { overflow: "hidden" },
  })
