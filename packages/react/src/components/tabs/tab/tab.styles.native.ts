import type { TextStyle, ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { TextColor } from "../../text/text.types"

type TabStyles = {
  tab: {
    view: ViewStyle
    fullWidth: ViewStyle
    pressed: ViewStyle
  }
  label: {
    view: ViewStyle
    text: TextStyle
    sizer: TextStyle
    overlay: TextStyle
  }
  weight: { selected: TextStyle }
  textColor: Record<string, TextStyle>
  disabled: { text: TextStyle; line: ViewStyle }
  line: {
    track: ViewStyle
    trackInverse: ViewStyle
    indicator: ViewStyle
  }
  lineColor: Record<string, ViewStyle>
}

export const useTabStyles: () => TabStyles = makeStyle((theme) => {
  const text: TextStyle = {
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
    fontWeight: String(
      theme.fonts.fontWeightRegular
    ) as TextStyle["fontWeight"],
  }
  const bold = String(theme.fonts.fontWeightBold) as TextStyle["fontWeight"]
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
    tab: {
      view: {
        alignItems: "center",
        // The content sits at the bottom, so a badge only adds height above its own tab.
        justifyContent: "flex-end",
        flexShrink: 0,
        paddingHorizontal: theme.spacings.spacingMd,
        paddingVertical: theme.spacings.spacingSm,
        gap: theme.spacings.spacingXs,
      },
      fullWidth: { flexGrow: 1 },
      pressed: { opacity: 0.7 },
    },
    label: {
      view: { alignItems: "center", justifyContent: "center" },
      text: { ...text, textAlign: "center" },
      // Bold copy that keeps the width of the tab when it is selected.
      sizer: { ...text, fontWeight: bold, textAlign: "center", opacity: 0 },
      overlay: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        textAlign: "center",
      },
    },
    weight: { selected: { fontWeight: bold } },
    textColor: Object.fromEntries(
      Object.entries(colors).map(([name, color]) => [name, { color }])
    ),
    disabled: {
      text: { color: theme.colors.colorDisabled },
      line: { backgroundColor: theme.colors.borderDisabled },
    },
    line: {
      track: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: theme.borderWidths.borderWidthSm,
        backgroundColor: theme.colors.borderPrimary,
      },
      trackInverse: { backgroundColor: theme.colors.borderInverse },
      indicator: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: theme.borderWidths.borderWidthMd,
      },
    },
    lineColor: Object.fromEntries(
      Object.entries(colors).map(([name, color]) => [
        name,
        { backgroundColor: color },
      ])
    ),
  }
})
