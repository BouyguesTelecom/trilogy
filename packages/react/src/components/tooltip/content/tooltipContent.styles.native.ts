import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type TooltipContentStyles = {
  contentView: ViewStyle
  contentText: TextStyle
  textColorPrimary: TextStyle
  textColorInverse: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TooltipContentStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TooltipContentStyles>({
            contentView: {
              paddingVertical: theme.spacings.spacingSm,
              paddingHorizontal: theme.spacings.spacingMd,
              borderRadius: theme.radius.radiusMd,
            },
            contentText: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
            textColorPrimary: { color: theme.colors.colorPrimary },
            textColorInverse: { color: theme.colors.colorInverse },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TooltipContentStyles>>
