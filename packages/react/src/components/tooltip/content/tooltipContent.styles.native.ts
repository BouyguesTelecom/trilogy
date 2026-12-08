import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type TooltipContentStyles = {
  contentView: ViewStyle
  contentText: TextStyle
  textColorPrimary: TextStyle
  textColorInverse: TextStyle
}
type TooltipContentFixedStyles = Record<string, ViewStyle>

export const ARROW_SIZE = 6

export const styles: TooltipContentFixedStyles = StyleSheet.create({
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  content: {
    position: "absolute",
    alignSelf: "flex-start",
    flexGrow: 0,
    flexShrink: 1,
  },
  arrowBottom: {
    position: "absolute",
    top: -ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  arrowTop: {
    position: "absolute",
    bottom: -ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  arrowRight: {
    position: "absolute",
    left: -ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
  arrowLeft: {
    position: "absolute",
    right: -ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
})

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
