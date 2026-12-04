import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor } from "../../text/text.types"

type TabListStyles = {
  root: { view: ViewStyle }
  scroll: { view: ViewStyle }
  content: { start: ViewStyle; center: ViewStyle; end: ViewStyle }
  arrow: { view: ViewStyle; disabled: ViewStyle }
  arrowText: Record<string, TextStyle>
}

export const useTabListStyles: () => TabListStyles = makeStyle((theme) => {
  const colors: Record<TextColor, string> = {
    [TextColor.primary]: theme.colors.colorPrimary,
    [TextColor.secondary]: theme.colors.colorSecondary,
    [TextColor.information]: theme.colors.colorInformation,
    [TextColor.accent]: theme.colors.colorAccent,
    [TextColor.success]: theme.colors.colorSuccess,
    [TextColor.warning]: theme.colors.colorWarning,
    [TextColor.error]: theme.colors.colorError,
    [TextColor.brand]: theme.colors.colorBrand,
    [TextColor.inverse]: theme.colors.colorInverse,
  }
  return {
    root: {
      view: {
        flexDirection: "row",
        alignItems: "stretch",
        alignSelf: "stretch",
      },
    },
    // The tabs are cut at the edge of this view, before the arrows.
    scroll: { view: { flexShrink: 1, flexGrow: 1 } },
    content: {
      start: { flexGrow: 1, justifyContent: "flex-start" },
      center: { flexGrow: 1, justifyContent: "center" },
      end: { flexGrow: 1, justifyContent: "flex-end" },
    },
    arrow: {
      view: {
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: theme.spacings.spacingXs,
      },
      disabled: { opacity: 0.3 },
    },
    arrowText: Object.fromEntries(
      Object.entries(colors).map(([name, color]) => [
        name,
        {
          color,
          fontFamily: theme.fonts.fontFamilyPrimary,
          fontSize: theme.fonts.fontSizeMd,
        },
      ])
    ),
  }
})
