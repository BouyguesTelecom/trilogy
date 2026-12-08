import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type SegmentedControlFixedStyles = {
  root: ViewStyle
  track: ViewStyle
  indicator: ViewStyle
}

type SegmentedControlStyles = {
  root: ViewStyle
  track: ViewStyle
  indicator: ViewStyle
}

export const styles: SegmentedControlFixedStyles = StyleSheet.create({
  root: { alignSelf: "stretch", borderWidth: 1 },
  track: { flexDirection: "row" },
  indicator: { position: "absolute", top: 0, bottom: 0, left: 0 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, SegmentedControlStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<SegmentedControlStyles>({
            root: {
              padding: theme.spacings.spacingXxs,
              borderColor: theme.colors.borderPrimary,
              borderRadius: theme.radius.radiusSm,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            track: { columnGap: theme.spacings.spacingXxs },
            indicator: {
              borderRadius: theme.radius.radiusSm,
              backgroundColor: theme.colors.backgroundSecondary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, SegmentedControlStyles>>
