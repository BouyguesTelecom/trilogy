import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ComponentThemeStyles = {
  view: ViewStyle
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
            view: {
              columnGap: theme.spacings.spacingXs,
              rowGap: theme.spacings.spacingXs,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = {
  view: ViewStyle
  separatorView: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    view: {
      flexDirection: "row",
      alignItems: "center",
      flexWrap: "wrap",
    },
    separatorView: { flexShrink: 0 },
  })
