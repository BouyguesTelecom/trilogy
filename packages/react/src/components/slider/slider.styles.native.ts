import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type SliderFixedStyles = Record<string, ViewStyle>

export const styles: SliderFixedStyles = StyleSheet.create({
  root: { alignSelf: "stretch" },
  control: { justifyContent: "center" },
  track: { position: "absolute", left: 0, right: 0 },
  range: { position: "absolute" },
  thumb: {
    position: "absolute",
    top: 0,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.16,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  mark: { position: "absolute", top: 0 },
})

type SliderStyles = {
  root: ViewStyle
  label: TextStyle
  labelDisabled: TextStyle
  control: ViewStyle
  track: ViewStyle
  trackSmall: ViewStyle
  range: ViewStyle
  rangeSmall: ViewStyle
  rangeDisabled: ViewStyle
  thumb: ViewStyle
  marks: ViewStyle
  markText: TextStyle
  markDisabledText: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, SliderStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        const thumb = theme.spacings.spacingLg
        const thickness = theme.spacings.spacingXs
        const thin = theme.spacings.spacingXxs
        const textBase: TextStyle = {
          color: theme.colors.colorPrimary,
          fontFamily: theme.fonts.fontFamilyPrimary,
          fontSize: theme.fonts.fontSizeBase,
          fontWeight: String(
            theme.fonts.fontWeightRegular
          ) as TextStyle["fontWeight"],
        }
        return [
          mode,
          StyleSheet.create<SliderStyles>({
            root: {
              rowGap: theme.spacings.spacingXs,
            },
            label: textBase,
            labelDisabled: { color: theme.colors.colorDisabled },
            control: { height: thumb },
            track: {
              top: (thumb - thickness) / 2,
              backgroundColor: theme.colors.borderPrimary,
              height: thickness,
              borderRadius: theme.radius.radiusFull,
            },
            trackSmall: {
              top: (thumb - thin) / 2,
              height: thin,
            },
            range: {
              top: (thumb - thickness) / 2,
              height: thickness,
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.backgroundSecondary,
            },
            rangeSmall: {
              top: (thumb - thin) / 2,
              height: thin,
            },
            rangeDisabled: { backgroundColor: theme.colors.colorDisabled },
            thumb: {
              width: thumb,
              height: thumb,
              borderRadius: theme.radius.radiusFull,
              borderColor: theme.colors.borderPrimary,
              backgroundColor: theme.colors.backgroundPrimary,
            },
            marks: { height: theme.fonts.fontSizeBase * 1.5 },
            markText: {
              ...textBase,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            markDisabledText: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, SliderStyles>>
