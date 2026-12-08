import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type SwitchStyles = Record<string, ViewStyle | TextStyle>
type SwitchFixedStyles = Record<string, ViewStyle>

export const styles: SwitchFixedStyles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center" },
  fit: { alignSelf: "auto" },
  fullWidth: { alignSelf: "stretch", justifyContent: "space-between" },
  track: { justifyContent: "center" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, SwitchStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<SwitchStyles>({
            rootView: { gap: theme.spacings.spacingMd },
            trackView: {
              width: theme.sizes.sizeMd,
              height: theme.spacings.spacingLg,
              padding: theme.borderWidths.borderWidthMd,
              borderRadius: theme.radius.radiusFull,
            },
            trackUnchecked: { backgroundColor: theme.colors.borderPrimary },
            trackChecked: { backgroundColor: theme.colors.backgroundSecondary },
            trackDisabled: {
              backgroundColor: theme.colors.backgroundFieldDisabled,
            },
            thumbView: {
              width: theme.iconSizes.iconSizeSm,
              height: theme.iconSizes.iconSizeSm,
              borderWidth: theme.borderWidths.borderWidthSm,
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            thumbUnchecked: { borderColor: theme.colors.borderPrimary },
            thumbChecked: { borderColor: theme.colors.borderMain },
            thumbDisabled: { borderColor: theme.colors.borderDisabled },
            labelDisabled: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, SwitchStyles>>
