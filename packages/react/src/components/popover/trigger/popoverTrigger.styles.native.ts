import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type PopoverTriggerFixedStyles = { view: ViewStyle }

export const styles: PopoverTriggerFixedStyles = StyleSheet.create({
  view: { alignSelf: "flex-start" },
})

type PopoverTriggerThemeStyles = { text: TextStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, PopoverTriggerThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<PopoverTriggerThemeStyles>({
            text: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, PopoverTriggerThemeStyles>>
