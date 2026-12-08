import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import { AlertStatus } from "./alert.types"

type ComponentThemeStyles = {
  baseContainer: ViewStyle
  baseContent: ViewStyle
  baseTitle: TextStyle
  baseDescription: TextStyle
} & Record<`${AlertStatus}${"View" | "Text"}`, ViewStyle | TextStyle>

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
          StyleSheet.create<ComponentThemeStyles>({
            baseContainer: {
              borderRadius: theme.radius.radiusMd,
              padding: theme.spacings.spacingMd,
              borderWidth: theme.borderWidths.borderWidthSm,
              gap: theme.spacings.spacingSm,
            },
            baseContent: { gap: theme.spacings.spacingXs },
            baseTitle: {
              fontFamily: theme.fonts.fontFamilySecondary,
              fontSize: theme.fonts.fontSizeBase,
              fontWeight: String(
                theme.fonts.fontWeightBold
              ) as TextStyle["fontWeight"],
              color: theme.colors.colorPrimary,
            },
            baseDescription: {
              fontFamily: theme.fonts.fontFamilyPrimary,
              fontSize: theme.fonts.fontSizeSm,
              fontWeight: String(
                theme.fonts.fontWeightRegular
              ) as TextStyle["fontWeight"],
              color: theme.colors.colorPrimary,
            },
            [`${AlertStatus.information}View`]: {
              backgroundColor: theme.colors.backgroundInformationSubtle,
              borderColor: theme.colors.borderInformation,
            },
            [`${AlertStatus.information}Text`]: {
              color: theme.colors.colorPrimary,
            },
            [`${AlertStatus.success}View`]: {
              backgroundColor: theme.colors.backgroundSuccessSubtle,
              borderColor: theme.colors.borderSuccess,
            },
            [`${AlertStatus.success}Text`]: {
              color: theme.colors.colorPrimary,
            },
            [`${AlertStatus.error}View`]: {
              backgroundColor: theme.colors.backgroundErrorSubtle,
              borderColor: theme.colors.borderError,
            },
            [`${AlertStatus.error}Text`]: { color: theme.colors.colorPrimary },
            [`${AlertStatus.warning}View`]: {
              backgroundColor: theme.colors.backgroundWarningSubtle,
              borderColor: theme.colors.borderWarning,
            },
            [`${AlertStatus.warning}Text`]: {
              color: theme.colors.colorPrimary,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = {
  container: ViewStyle
  content: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    container: {
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "flex-start",
    },
    content: {
      flexShrink: 1,
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "flex-start",
    },
  })
