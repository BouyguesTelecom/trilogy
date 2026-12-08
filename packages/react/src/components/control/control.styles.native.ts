import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

export type ControlFixedStyles = {
  controlBase: ViewStyle
  controlFocused: ViewStyle
  controlCounter: ViewStyle
}

export const styles: ControlFixedStyles = StyleSheet.create({
  controlBase: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
  },
  controlFocused: { outlineStyle: "solid", outlineOffset: 0 },
  controlCounter: { position: "relative" },
})

export type ControlThemedStyles = {
  controlBase: ViewStyle
  controlFocused: ViewStyle
  controlDisabled: ViewStyle
  controlSuccess: ViewStyle
  controlWarning: ViewStyle
  controlError: ViewStyle
  controlFocusedSuccess: ViewStyle
  controlFocusedWarning: ViewStyle
  controlFocusedError: ViewStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ControlThemedStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ControlThemedStyles>({
            controlBase: {
              minHeight: theme.sizes.sizeMd,
              borderWidth: theme.borderWidths.borderWidthSm,
              borderColor: theme.colors.borderMainHover,
              borderRadius: theme.radius.radiusSm,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            controlFocused: {
              outlineWidth: theme.borderWidths.borderWidthMd,
              outlineColor: theme.colors.borderMainHover,
            },
            controlDisabled: { borderColor: theme.colors.borderDisabled },
            controlSuccess: { borderColor: theme.colors.borderSuccess },
            controlWarning: { borderColor: theme.colors.borderWarning },
            controlError: { borderColor: theme.colors.borderError },
            controlFocusedSuccess: {
              outlineWidth: theme.borderWidths.borderWidthMd,
              outlineColor: theme.colors.borderSuccess,
            },
            controlFocusedWarning: {
              outlineWidth: theme.borderWidths.borderWidthMd,
              outlineColor: theme.colors.borderWarning,
            },
            controlFocusedError: {
              outlineWidth: theme.borderWidths.borderWidthMd,
              outlineColor: theme.colors.borderError,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ControlThemedStyles>>
