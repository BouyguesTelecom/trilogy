import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import { tokenStyles } from "../cardTokens.native"
import type { CardContentPadding } from "./cardContent.types"

type CardContentStyles = {
  baseView: ViewStyle
  baseText: TextStyle
} & Record<`padding${Capitalize<CardContentPadding>}`, ViewStyle>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

const styleFactory = (theme: ActiveTrilogyTheme): CardContentStyles => {
  const padding = tokenStyles<CardContentPadding>(
    theme.spacings,
    "spacing",
    (value) => ({ padding: value })
  )
  return {
    baseView: {
      padding: theme.spacings.spacingMd,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    baseText: { color: theme.colors.colorPrimary },
    ...(Object.fromEntries(
      Object.entries(padding).map(([key, value]) => [
        `padding${capitalize(key)}`,
        value,
      ])
    ) as Record<`padding${Capitalize<CardContentPadding>}`, ViewStyle>),
  }
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CardContentStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<CardContentStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CardContentStyles>>

type ComponentStaticStyles = { horizontalView: ViewStyle }

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    horizontalView: { flex: 1, minWidth: 0 },
  })
