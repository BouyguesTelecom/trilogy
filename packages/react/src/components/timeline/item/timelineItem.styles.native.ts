import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type TimelineItemFixedStyles = {
  itemVertical: ViewStyle
  itemHorizontal: ViewStyle
  railVertical: ViewStyle
  railHorizontal: ViewStyle
  bodyVertical: ViewStyle
  connector: ViewStyle
}

type TimelineItemStyles = Record<string, ViewStyle> & {
  captionText: TextStyle
}

export const styles: TimelineItemFixedStyles = StyleSheet.create({
  itemVertical: { flexDirection: "row" },
  itemHorizontal: { flex: 1, flexDirection: "column" },
  railVertical: { alignItems: "center" },
  railHorizontal: { flexDirection: "row", alignItems: "center" },
  bodyVertical: { flex: 1 },
  connector: { flex: 1 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TimelineItemStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TimelineItemStyles>({
            itemVertical: {
              gap: theme.spacings.spacingSm,
            },
            itemHorizontal: {
              gap: theme.spacings.spacingXs,
            },
            railVertical: {
              minWidth: theme.spacings.spacingXl,
              gap: theme.spacings.spacingXxs,
              paddingBottom: theme.spacings.spacingXxs,
            },
            railHorizontal: {
              minHeight: theme.spacings.spacingXl,
              gap: theme.spacings.spacingXxs,
              paddingRight: theme.spacings.spacingXxs,
            },
            bodyVertical: {
              gap: theme.spacings.spacingXs,
              paddingBottom: theme.spacings.spacingMd,
            },
            bodyHorizontal: { gap: theme.spacings.spacingXs },
            connectorVertical: {
              width: theme.borderWidths.borderWidthMd,
            },
            connectorHorizontal: {
              height: theme.borderWidths.borderWidthMd,
            },
            connectorCompleted: {
              backgroundColor: theme.colors.borderMain,
            },
            connectorCurrent: {
              backgroundColor: theme.colors.borderMain,
            },
            connectorUpcoming: {
              backgroundColor: theme.colors.borderPrimary,
            },
            captionText: {
              color: theme.colors.colorSecondary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeXs,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TimelineItemStyles>>
