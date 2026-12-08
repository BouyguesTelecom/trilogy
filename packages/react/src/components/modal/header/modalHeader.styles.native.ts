import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ModalHeaderFixedStyles = { view: ViewStyle }

export const styles: ModalHeaderFixedStyles = StyleSheet.create({
  view: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
})

type ModalHeaderThemeStyles = { view: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ModalHeaderThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ModalHeaderThemeStyles>({
            view: {
              gap: theme.spacings.spacingMd,
              padding: theme.spacings.spacingMd,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ModalHeaderThemeStyles>>
