import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type TooltipTriggerThemeStyles = { text: TextStyle }
type TooltipTriggerFixedStyles = { view: ViewStyle }

export const styles: TooltipTriggerFixedStyles = StyleSheet.create({
  view: { alignSelf: "flex-start" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TooltipTriggerThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TooltipTriggerThemeStyles>({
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
) as Record<string, Record<TrilogyThemeMode, TooltipTriggerThemeStyles>>
