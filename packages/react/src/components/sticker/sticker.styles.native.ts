import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type StickerFixedStyles = { base: ViewStyle }

type StickerStyles = {
  baseView: ViewStyle
  baseText: TextStyle
  sizeDefaultView: ViewStyle
  sizeSmallView: ViewStyle
  sizeDefaultText: TextStyle
  sizeSmallText: TextStyle
  textColorPrimary: TextStyle
  textColorInverse: TextStyle
}

export const styles: StickerFixedStyles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, StickerStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<StickerStyles>({
            baseView: {
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.backgroundSecondary,
            },
            baseText: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
            },
            sizeDefaultView: {
              height: theme.sizes.sizeSm,
              paddingHorizontal: theme.spacings.spacingMd,
              gap: theme.spacings.spacingXs,
            },
            sizeSmallView: {
              height: theme.spacings.spacingLg,
              paddingHorizontal: theme.spacings.spacingSm,
              gap: theme.spacings.spacingXxs,
            },
            sizeDefaultText: { fontSize: theme.fonts.fontSizeBase },
            sizeSmallText: { fontSize: theme.fonts.fontSizeXs },
            textColorPrimary: { color: theme.colors.colorPrimary },
            textColorInverse: { color: theme.colors.colorInverse },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, StickerStyles>>
