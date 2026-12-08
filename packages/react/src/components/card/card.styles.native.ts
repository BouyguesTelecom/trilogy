import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

import type { CardBorderRadius, CardPadding } from "./card.types"
import { tokenStyles } from "./cardTokens.native"

type ComponentThemeStyles = {
  baseView: ViewStyle
  variantOutlined: ViewStyle
  variantAccentStart: ViewStyle
} & Record<`borderRadius${Capitalize<CardBorderRadius>}`, ViewStyle> &
  Record<`padding${Capitalize<CardPadding>}`, ViewStyle>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

const prefixedTokenStyles = <Token extends string, Prefix extends string>(
  tokenStyles: Record<Token, ViewStyle>,
  prefix: Prefix
): Record<`${Prefix}${Capitalize<Token>}`, ViewStyle> =>
  Object.fromEntries(
    Object.entries(tokenStyles).map(([token, style]) => [
      `${prefix}${capitalize(token)}`,
      style,
    ])
  ) as Record<`${Prefix}${Capitalize<Token>}`, ViewStyle>

const styleFactory = (theme: ActiveTrilogyTheme): ComponentThemeStyles => {
  const borderRadius = tokenStyles<CardBorderRadius>(
    theme.radius,
    "radius",
    (value) => ({ borderRadius: value })
  )
  const padding = tokenStyles<CardPadding>(
    theme.spacings,
    "spacing",
    (value) => ({ padding: value })
  )

  return {
    baseView: {
      borderRadius: theme.radius.radiusLg,
      backgroundColor: theme.colors.backgroundPrimary,
    },
    variantOutlined: {
      boxShadow: `0px 0px 0px ${theme.borderWidths.borderWidthSm}px ${theme.colors.borderMain}`,
    },
    variantAccentStart: {
      boxShadow: `${-theme.borderWidths.borderWidthLg}px 0px 0px ${theme.colors.borderMain}`,
    },
    ...prefixedTokenStyles(borderRadius, "borderRadius"),
    ...prefixedTokenStyles(padding, "padding"),
  }
}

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
          StyleSheet.create<ComponentThemeStyles>(styleFactory(theme)),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type CardStaticStyles = {
  baseView: ViewStyle
  orientationVertical: ViewStyle
  orientationHorizontal: ViewStyle
  variantShadow: ViewStyle
}

export const styles: CardStaticStyles = StyleSheet.create<CardStaticStyles>({
  baseView: { overflow: "hidden" },
  orientationVertical: { flexDirection: "column" },
  orientationHorizontal: { flexDirection: "row" },
  variantShadow: { boxShadow: "0px 4px 12px rgba(0,0,0,0.14)" },
})
