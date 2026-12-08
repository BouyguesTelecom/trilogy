import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type CountdownStyles = {
  baseView: ViewStyle
  baseText: TextStyle
  baseUnit: TextStyle
  sizeViewDefault: ViewStyle
  sizeViewSmall: ViewStyle
  sizeTextDefault: TextStyle
  sizeTextSmall: TextStyle
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CountdownStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<CountdownStyles>({
            baseView: {
              backgroundColor: theme.colors.backgroundAccentSubtle,
              paddingHorizontal: theme.spacings.spacingSm,
              paddingVertical: theme.spacings.spacingXs,
            },
            baseText: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              color: theme.colors.colorPrimary,
              fontWeight: String(
                theme.fonts.fontWeightSemibold
              ) as TextStyle["fontWeight"],
            },
            baseUnit: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeXs,
              color: theme.colors.colorPrimary,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
            },
            sizeViewDefault: { borderRadius: theme.radius.radiusMd },
            sizeViewSmall: { borderRadius: theme.radius.radiusSm },
            sizeTextDefault: { fontSize: theme.fonts.fontSizeMd },
            sizeTextSmall: { fontSize: theme.fonts.fontSizeBase },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CountdownStyles>>

type ComponentStaticStyles = { view: ViewStyle }

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    view: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
    },
  })
