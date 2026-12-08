import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type PopoverContentFixedStyles = { overlay: ViewStyle; content: ViewStyle }

export const styles: PopoverContentFixedStyles = StyleSheet.create({
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  content: {
    position: "absolute",
    alignSelf: "flex-start",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
    elevation: 8,
    flexGrow: 0,
    flexShrink: 1,
  },
})

type PopoverContentThemeStyles = { content: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, PopoverContentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<PopoverContentThemeStyles>({
            content: {
              padding: theme.spacings.spacingMd,
              borderRadius: theme.radius.radiusMd,
              backgroundColor: theme.colors.backgroundPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, PopoverContentThemeStyles>>
