import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type DropdownItemFixedStyles = { baseView: ViewStyle; baseText: TextStyle }

export const styles: DropdownItemFixedStyles = StyleSheet.create({
  baseView: { flexDirection: "row", alignItems: "center" },
  baseText: { flexShrink: 1, flexWrap: "wrap" },
})

type DropdownItemStyles = {
  baseView: ViewStyle
  baseText: TextStyle
  activeView: ViewStyle
  activeText: TextStyle
  disabledText: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, DropdownItemStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<DropdownItemStyles>({
            baseView: {
              gap: theme.spacings.spacingXs,
              padding: theme.spacings.spacingSm,
              borderRadius: theme.radius.radiusSm,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            baseText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
            activeView: {
              backgroundColor: theme.colors.backgroundPrimaryHover,
            },
            activeText: {
              fontWeight: String(
                theme.fonts.fontWeightSemibold
              ) as TextStyle["fontWeight"],
            },
            disabledText: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, DropdownItemStyles>>
