import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ModalContentFixedStyles = {
  overlay: ViewStyle
  backdrop: ViewStyle
  content: ViewStyle
}

export const styles: ModalContentFixedStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backdrop: StyleSheet.absoluteFill,
  content: { width: "90%", maxHeight: "90%", overflow: "hidden" },
})

type ModalContentThemeStyles = {
  overlay: ViewStyle
  backdrop: ViewStyle
  content: ViewStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ModalContentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ModalContentThemeStyles>({
            overlay: { padding: theme.spacings.spacingMd },
            backdrop: { backgroundColor: theme.colors.backgroundOverlay },
            content: {
              borderRadius: theme.radius.radiusLg,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ModalContentThemeStyles>>
