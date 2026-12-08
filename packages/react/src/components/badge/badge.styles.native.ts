import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import type { BadgeSize } from "./badge.types"

type ComponentThemeStyles = {
  baseView: ViewStyle
  baseText: TextStyle
  defaultView: ViewStyle
  smallView: ViewStyle
  defaultText: TextStyle
  smallText: TextStyle
  primaryText: TextStyle
  inverseText: TextStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): ComponentThemeStyles => ({
  baseView: {
    paddingHorizontal: theme.spacings.spacingXxs,
    gap: theme.spacings.spacingXxs,
    borderRadius: theme.radius.radiusFull,
    backgroundColor: theme.colors.backgroundSecondary,
  },
  baseText: {
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontWeight: String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"],
  },
  defaultView: {
    height: theme.spacings.spacingLg,
    minWidth: theme.spacings.spacingLg,
  },
  smallView: { height: theme.sizes.sizeXs, minWidth: theme.sizes.sizeXs },
  defaultText: {
    fontSize: theme.fonts.fontSizeSm,
    lineHeight: theme.spacings.spacingLg,
  },
  smallText: {
    fontSize: theme.fonts.fontSizeXs,
    lineHeight: theme.sizes.sizeXs,
  },
  primaryText: { color: theme.colors.colorPrimary },
  inverseText: { color: theme.colors.colorInverse },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, ComponentThemeStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<ComponentThemeStyles>(styleFactory(theme)),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = {
  baseContainer: ViewStyle
  baseView: ViewStyle
  anchorTopLeft: ViewStyle
  anchorTopRight: ViewStyle
  anchorBottomLeft: ViewStyle
  anchorBottomRight: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    baseContainer: { alignSelf: "flex-start" },
    baseView: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    anchorTopLeft: {
      position: "absolute",
      top: 0,
      left: 0,
      transform: [{ translateX: "-25%" }, { translateY: "-25%" }],
    },
    anchorTopRight: {
      position: "absolute",
      top: 0,
      right: 0,
      transform: [{ translateX: "25%" }, { translateY: "-25%" }],
    },
    anchorBottomLeft: {
      position: "absolute",
      bottom: 0,
      left: 0,
      transform: [{ translateX: "-25%" }, { translateY: "25%" }],
    },
    anchorBottomRight: {
      position: "absolute",
      bottom: 0,
      right: 0,
      transform: [{ translateX: "25%" }, { translateY: "25%" }],
    },
  })
