import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ModalBodyThemeStyles = { view: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ModalBodyThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ModalBodyThemeStyles>({
            view: {
              padding: theme.spacings.spacingMd,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ModalBodyThemeStyles>>
