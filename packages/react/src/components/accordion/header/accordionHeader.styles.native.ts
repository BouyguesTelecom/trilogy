import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type ComponentThemeStyles = {
  headerView: ViewStyle
  headerText: TextStyle
  headerDisabledText: TextStyle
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
            headerView: {
              gap: theme.spacings.spacingMd,
              padding: theme.spacings.spacingMd,
            },
            headerText: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
              color: theme.colors.colorPrimary,
            },
            headerDisabledText: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = {
  headerText: TextStyle
  headerView: ViewStyle
  iconView: ViewStyle
  iconOpen: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    headerText: { flexShrink: 1 },
    headerView: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    iconView: { marginLeft: "auto", flexShrink: 0 },
    iconOpen: { transform: [{ rotate: "180deg" }] },
  })
