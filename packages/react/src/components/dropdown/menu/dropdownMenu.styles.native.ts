import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type DropdownMenuFixedStyles = {
  overlayView: ViewStyle
  backdropView: ViewStyle
  menuView: ViewStyle
}

export const styles: DropdownMenuFixedStyles = StyleSheet.create({
  overlayView: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  backdropView: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  menuView: {
    position: "absolute",
    alignSelf: "flex-start",
    minWidth: 200,
    boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
    elevation: 8,
    flexGrow: 0,
    flexShrink: 1,
  },
})

type DropdownMenuStyles = { menuView: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DropdownMenuStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DropdownMenuStyles>({
            menuView: {
              padding: theme.spacings.spacingXs,
              borderRadius: theme.radius.radiusMd,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DropdownMenuStyles>>
