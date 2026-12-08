import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import { TextColor } from "../../text/text.types"

type TabStyles = Record<string, ViewStyle | TextStyle>

export const styles: TabStyles = StyleSheet.create({
  tabRoot: { alignItems: "center", justifyContent: "flex-end", flexShrink: 0 },
  tabFullWidth: { flexGrow: 1 },
  tabPressed: { opacity: 0.7 },
  labelView: { alignItems: "center", justifyContent: "center" },
  labelSizer: { textAlign: "center", opacity: 0 },
  labelOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    textAlign: "center",
  },
  lineTrack: { position: "absolute", left: 0, right: 0, bottom: 0 },
  lineIndicator: { position: "absolute", left: 0, right: 0, bottom: 0 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TabStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, modeColors]) => {
        const theme = { ...modes, colors: modeColors } as ActiveTrilogyTheme
        const text: TextStyle = {
          fontFamily: theme.fonts.fontFamilyPrimary,
          fontSize: theme.fonts.fontSizeBase,
          fontWeight: String(
            theme.fonts.fontWeightRegular
          ) as TextStyle["fontWeight"],
        }
        const bold = String(
          theme.fonts.fontWeightBold
        ) as TextStyle["fontWeight"]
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
        return [
          mode,
          StyleSheet.create<TabStyles>({
            tabView: {
              paddingHorizontal: theme.spacings.spacingMd,
              paddingVertical: theme.spacings.spacingSm,
              gap: theme.spacings.spacingXs,
            },
            labelText: { ...text },
            // Bold copy that keeps the width of the tab when it is selected.
            labelSizer: { ...text, fontWeight: bold },
            weightSelected: { fontWeight: bold },
            ...Object.fromEntries(
              Object.entries(colors).map(([name, color]) => [
                `textColor_${name}`,
                { color },
              ])
            ),
            disabledText: { color: theme.colors.colorDisabled },
            disabledLine: { backgroundColor: theme.colors.borderDisabled },
            lineTrack: {
              height: theme.borderWidths.borderWidthSm,
              backgroundColor: theme.colors.borderPrimary,
            },
            lineTrackInverse: { backgroundColor: theme.colors.borderInverse },
            lineIndicator: { height: theme.borderWidths.borderWidthMd },
            ...Object.fromEntries(
              Object.entries(colors).map(([name, color]) => [
                `lineColor_${name}`,
                { backgroundColor: color },
              ])
            ),
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TabStyles>>
