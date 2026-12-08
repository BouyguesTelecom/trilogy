import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ComponentThemeStyles = { groupView: ViewStyle }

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
            groupView: { gap: theme.spacings.spacingSm },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = { groupView: ViewStyle }

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    groupView: { flexDirection: "column" },
  })
