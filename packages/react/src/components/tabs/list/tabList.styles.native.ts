import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import { TextColor } from "../../text/text.types"

type TabListStyles = { arrow: ViewStyle } & Record<string, TextStyle>
type TabListFixedStyles = Record<string, ViewStyle>

export const styles: TabListFixedStyles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "stretch", alignSelf: "stretch" },
  scroll: { flexShrink: 1, flexGrow: 1 },
  contentStart: { flexGrow: 1, justifyContent: "flex-start" },
  contentCenter: { flexGrow: 1, justifyContent: "center" },
  contentEnd: { flexGrow: 1, justifyContent: "flex-end" },
  arrow: { alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.3 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TabListStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, modeColors]) => {
        const theme = { ...modes, colors: modeColors } as ActiveTrilogyTheme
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
          StyleSheet.create<TabListStyles>({
            arrow: { paddingHorizontal: theme.spacings.spacingXs },
            ...Object.fromEntries(
              Object.entries(colors).map(([name, color]) => [
                `arrowText_${name}`,
                {
                  color,
                  fontFamily: theme.fonts.fontFamilyPrimary,
                  fontSize: theme.fonts.fontSizeMd,
                },
              ])
            ),
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TabListStyles>>
