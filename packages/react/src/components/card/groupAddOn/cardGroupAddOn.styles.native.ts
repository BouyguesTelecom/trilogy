import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type CardGroupAddOnStyles = { paddingHorizontal: ViewStyle }

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CardGroupAddOnStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<CardGroupAddOnStyles>({
            paddingHorizontal: {
              paddingHorizontal: theme.spacings.spacingMd,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CardGroupAddOnStyles>>
