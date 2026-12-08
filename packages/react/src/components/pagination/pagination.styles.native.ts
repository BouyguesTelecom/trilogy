import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type PaginationFixedStyles = {
  root: ViewStyle
  control: ViewStyle
  arrow: ViewStyle
  ellipsis: ViewStyle
}

export const styles: PaginationFixedStyles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center", flexWrap: "wrap" },
  control: { alignItems: "center", justifyContent: "center" },
  arrow: { flexDirection: "row" },
  ellipsis: { alignItems: "center", justifyContent: "center" },
})

type PaginationStyles = {
  rootView: ViewStyle
  controlView: ViewStyle
  controlArrow: ViewStyle
  controlCurrent: ViewStyle
  controlPressed: ViewStyle
  controlDisabled: ViewStyle
  controlText: TextStyle
  controlCurrentText: TextStyle
  controlDisabledText: TextStyle
  ellipsisView: ViewStyle
  ellipsisText: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, PaginationStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<PaginationStyles>({
            rootView: {
              columnGap: theme.spacings.spacingXxs,
              rowGap: theme.spacings.spacingXxs,
            },
            controlView: {
              minWidth: theme.sizes.sizeSm,
              height: theme.sizes.sizeSm,
              paddingHorizontal: theme.spacings.spacingXxs,
              borderRadius: theme.radius.radiusFull,
            },
            controlArrow: {
              columnGap: theme.spacings.spacingXs,
              paddingHorizontal: theme.spacings.spacingXs,
            },
            controlCurrent: {
              backgroundColor: theme.colors.backgroundSecondary,
            },
            controlPressed: {
              backgroundColor: theme.colors.backgroundBrandSubtle,
            },
            controlDisabled: { backgroundColor: theme.colors.background },
            controlText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
            controlCurrentText: { color: theme.colors.colorInverse },
            controlDisabledText: { color: theme.colors.colorDisabled },
            ellipsisView: {
              minWidth: theme.sizes.sizeSm,
              height: theme.sizes.sizeSm,
            },
            ellipsisText: {
              color: theme.colors.colorPrimary,
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeBase,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, PaginationStyles>>
