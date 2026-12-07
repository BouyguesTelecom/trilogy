import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type TextStyle, type ViewStyle } from "react-native"

import { tokenStyles } from "../cardTokens.native"
import type { CardFooterPadding } from "./cardFooter.types"

type CardFooterStyles = {
  baseView: ViewStyle
  baseText: TextStyle
} & Record<`padding${Capitalize<CardFooterPadding>}`, ViewStyle>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

const styleFactory = (theme: ActiveTrilogyTheme): CardFooterStyles => {
  const padding = tokenStyles<CardFooterPadding>(
    theme.spacings,
    "spacing",
    (value) => ({ padding: value })
  )
  return {
    baseView: {
      padding: theme.spacings.spacingMd,
      backgroundColor: theme.colors.backgroundPrimary,
      borderTopWidth: theme.borderWidths.borderWidthSm,
      borderTopColor: theme.colors.borderPrimary,
    },
    baseText: { color: theme.colors.colorPrimary },
    ...(Object.fromEntries(
      Object.entries(padding).map(([key, value]) => [
        `padding${capitalize(key)}`,
        value,
      ])
    ) as Record<`padding${Capitalize<CardFooterPadding>}`, ViewStyle>),
  }
}

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CardFooterStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<CardFooterStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CardFooterStyles>>
