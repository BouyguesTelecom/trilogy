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

type ComponentStaticStyles = {
  baseView: ViewStyle
  alignStart: ViewStyle
  alignCenter: ViewStyle
  alignEnd: ViewStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    baseView: {
      zIndex: 1,
      flexDirection: "row",
      alignItems: "center",
      overflow: "visible",
    },
    alignStart: { justifyContent: "flex-start" },
    alignCenter: { justifyContent: "center" },
    alignEnd: { justifyContent: "flex-end" },
  })
