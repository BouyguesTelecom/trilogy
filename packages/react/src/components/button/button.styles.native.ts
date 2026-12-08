import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

type ComponentThemeStyles = Record<string, TextStyle | ViewStyle>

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
            baseLayout: {
              gap: theme.spacings.spacingSm,
            },
            baseButton: {
              borderRadius: theme.radius.radiusSm,
              borderWidth: theme.borderWidths.borderWidthSm,
              height: theme.sizes.sizeMd,
              padding: theme.spacings.spacingSm,
            },
            primaryView: {
              backgroundColor: theme.colors.backgroundSecondary,
              borderColor: theme.colors.borderMain,
            },
            primaryPressed: {
              backgroundColor: theme.colors.backgroundSecondaryPressed,
              borderColor: theme.colors.borderMainPressed,
            },
            primaryDisabled: {
              backgroundColor: theme.colors.backgroundField,
              borderColor: theme.colors.borderDisabled,
            },
            primaryText: { color: theme.colors.colorInverse },
            primaryDisabledText: { color: theme.colors.colorDisabled },
            secondaryView: {
              backgroundColor: theme.colors.backgroundPrimary,
              borderColor: theme.colors.borderPrimary,
            },
            secondaryPressed: {
              backgroundColor: theme.colors.backgroundPrimaryPressed,
              borderColor: theme.colors.borderMainPressed,
            },
            secondaryDisabled: {
              backgroundColor: theme.colors.backgroundField,
              borderColor: theme.colors.borderDisabled,
            },
            secondaryText: { color: theme.colors.colorPrimary },
            secondaryDisabledText: { color: theme.colors.colorDisabled },
            ghostView: {
              backgroundColor: theme.colors.backgroundTransparent,
              borderColor: theme.colors.borderTransparent,
            },
            ghostPressed: {
              backgroundColor: theme.colors.backgroundPrimaryPressed,
            },
            ghostDisabled: {
              backgroundColor: theme.colors.backgroundField,
              borderColor: theme.colors.borderDisabled,
            },
            ghostText: { color: theme.colors.colorPrimary },
            ghostDisabledText: { color: theme.colors.colorDisabled },
            conversionView: {
              backgroundColor: theme.colors.backgroundAccent,
              borderColor: theme.colors.borderAccent,
            },
            conversionPressed: {
              backgroundColor: theme.colors.backgroundAccentPressed,
              borderColor: theme.colors.borderAccentPressed,
            },
            conversionDisabled: {
              backgroundColor: theme.colors.backgroundField,
              borderColor: theme.colors.borderDisabled,
            },
            conversionText: { color: theme.colors.colorInverse },
            conversionDisabledText: { color: theme.colors.colorDisabled },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = { baseLayout: ViewStyle }

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    baseLayout: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
  })
