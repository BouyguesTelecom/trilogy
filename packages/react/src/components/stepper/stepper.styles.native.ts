import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type StepperFixedStyles = { root: ViewStyle; list: ViewStyle }

type StepperStyles = {
  root: ViewStyle
  steps: ViewStyle
  list: ViewStyle
  label: TextStyle
  counter: TextStyle
}

export const styles: StepperFixedStyles = StyleSheet.create({
  root: { alignSelf: "stretch" },
  list: { flexDirection: "row" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, StepperStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<StepperStyles>({
            root: { gap: theme.spacings.spacingXxs },
            steps: { gap: theme.spacings.spacingXs },
            list: { gap: theme.spacings.spacingXs },
            label: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            counter: {
              color: theme.colors.colorSecondary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, StepperStyles>>
