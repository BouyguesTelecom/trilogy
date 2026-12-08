import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type TimelineItemMarkerFixedStyles = { marker: ViewStyle }

type TimelineItemMarkerStyles = Record<string, ViewStyle> & {
  numberText: TextStyle
  checkText: TextStyle
}

export const styles: TimelineItemMarkerFixedStyles = StyleSheet.create({
  marker: { alignItems: "center", justifyContent: "center" },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, TimelineItemMarkerStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<TimelineItemMarkerStyles>({
            markerView: {
              width: theme.spacings.spacingXl,
              height: theme.spacings.spacingXl,
              borderRadius: theme.radius.radiusFull,
            },
            markerSmall: {
              width: theme.spacings.spacingMd,
              height: theme.spacings.spacingMd,
            },
            markerCompleted: {
              backgroundColor: theme.colors.backgroundSecondary,
            },
            markerCurrent: {
              backgroundColor: theme.colors.backgroundSecondary,
            },
            markerUpcoming: {
              backgroundColor: theme.colors.backgroundPressed,
            },
            statusInformation: {
              backgroundColor: theme.colors.backgroundInformation,
            },
            statusWarning: {
              backgroundColor: theme.colors.backgroundWarning,
            },
            statusSuccess: {
              backgroundColor: theme.colors.backgroundSuccess,
            },
            statusError: {
              backgroundColor: theme.colors.backgroundError,
            },
            dotView: {
              width: theme.spacings.spacingSm,
              height: theme.spacings.spacingSm,
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.colorInverse,
            },
            numberText: {
              color: theme.colors.colorInverse,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            checkText: { color: theme.colors.colorInverse },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, TimelineItemMarkerStyles>>
