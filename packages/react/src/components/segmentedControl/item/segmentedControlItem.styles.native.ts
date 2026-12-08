import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type SegmentedControlItemFixedStyles = { item: ViewStyle; layer: ViewStyle }

type SegmentedControlItemStyles = {
  item: ViewStyle
  itemPressed: ViewStyle
  itemDisabled: ViewStyle
  textNormal: TextStyle
  textChecked: TextStyle
  textDisabled: TextStyle
}

export const styles: SegmentedControlItemFixedStyles = StyleSheet.create({
  item: { flex: 1, alignItems: "center", justifyContent: "center" },
  layer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, SegmentedControlItemStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        const base: TextStyle = {
          fontFamily: theme.fonts.fontFamilyPrimary,
          fontSize: theme.fonts.fontSizeBase,
          fontWeight: String(
            theme.fonts.fontWeightRegular
          ) as TextStyle["fontWeight"],
        }
        return [
          mode,
          StyleSheet.create<SegmentedControlItemStyles>({
            item: {
              paddingVertical: theme.spacings.spacingSm,
              paddingHorizontal: theme.spacings.spacingMd,
            },
            itemPressed: {
              backgroundColor: theme.colors.backgroundPrimaryHover,
            },
            itemDisabled: {
              backgroundColor: theme.colors.backgroundPrimaryHover,
            },
            textNormal: { ...base, color: theme.colors.colorPrimary },
            textChecked: { ...base, color: theme.colors.colorInverse },
            textDisabled: { ...base, color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, SegmentedControlItemStyles>>
