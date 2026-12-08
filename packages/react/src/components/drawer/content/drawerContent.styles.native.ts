import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DrawerContentFixedStyles = {
  overlayView: ViewStyle
  backdropView: ViewStyle
  panelView: ViewStyle
  panelBottom: ViewStyle
  panelTop: ViewStyle
  panelLeft: ViewStyle
  panelRight: ViewStyle
}

export const styles: DrawerContentFixedStyles = StyleSheet.create({
  overlayView: { flex: 1 },
  backdropView: StyleSheet.absoluteFill,
  panelView: { position: "absolute", overflow: "hidden" },
  panelBottom: { bottom: 0, left: 0, right: 0, maxHeight: "90%" },
  panelTop: { top: 0, left: 0, right: 0, maxHeight: "90%" },
  panelLeft: { top: 0, bottom: 0, left: 0, width: "90%", maxWidth: 480 },
  panelRight: { top: 0, bottom: 0, right: 0, width: "90%", maxWidth: 480 },
})

type DrawerContentStyles = {
  backdropView: ViewStyle
  panelView: ViewStyle
  panelBottom: ViewStyle
  panelTop: ViewStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DrawerContentStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DrawerContentStyles>({
            backdropView: { backgroundColor: theme.colors.backgroundOverlay },
            panelView: { backgroundColor: theme.colors.backgroundPrimary },
            panelBottom: {
              borderTopLeftRadius: theme.radius.radiusLg,
              borderTopRightRadius: theme.radius.radiusLg,
            },
            panelTop: {
              borderBottomLeftRadius: theme.radius.radiusLg,
              borderBottomRightRadius: theme.radius.radiusLg,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DrawerContentStyles>>
