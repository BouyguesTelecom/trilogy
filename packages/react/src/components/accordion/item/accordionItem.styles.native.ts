import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ComponentThemeStyles = {
  itemView: ViewStyle
  itemHover: ViewStyle
  itemDisabled: ViewStyle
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
          StyleSheet.create<ComponentThemeStyles>({
            itemView: {
              borderWidth: theme.borderWidths.borderWidthSm,
              borderRadius: theme.radius.radiusMd,
              backgroundColor: theme.colors.backgroundPrimary,
              borderColor: theme.colors.borderPrimary,
            },
            itemHover: { backgroundColor: theme.colors.backgroundPrimaryHover },
            itemDisabled: {
              backgroundColor: theme.colors.backgroundPrimarySubtle,
              borderColor: theme.colors.borderDisabled,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, ComponentThemeStyles>>

type ComponentStaticStyles = { itemView: ViewStyle }

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    itemView: { flexDirection: "column" },
  })
