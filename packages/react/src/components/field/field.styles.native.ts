import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

import {
  FieldAlignItems,
  FieldJustifyContent,
  FieldOrientation,
} from "./field.types"

type FieldStyles = {
  rootVertical: ViewStyle
  rootHorizontal: ViewStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): FieldStyles => ({
  rootVertical: { gap: theme.spacings.spacingXs },
  rootHorizontal: {
    gap: theme.spacings.spacingMd,
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, FieldStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<FieldStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, FieldStyles>>
