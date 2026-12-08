import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type FieldContentFixedStyles = { root: ViewStyle }

export const styles: FieldContentFixedStyles = StyleSheet.create({
  root: { flexShrink: 1 },
})

type FieldContentStyles = { root: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, FieldContentStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<FieldContentStyles>({
            root: { gap: theme.spacings.spacingXxs },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, FieldContentStyles>>
