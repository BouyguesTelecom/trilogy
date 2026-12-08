import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ImageStyle } from "react-native"

type CardImageStyles = {
  insetImage: ImageStyle
}

const styleFactory = (theme: ActiveTrilogyTheme): CardImageStyles => ({
  insetImage: {
    margin: theme.spacings.spacingMd,
    borderRadius: theme.radius.radiusMd,
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, CardImageStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [mode, StyleSheet.create<CardImageStyles>(styleFactory(theme))]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, CardImageStyles>>

type ComponentStaticStyles = {
  baseImage: ImageStyle
  horizontalImage: ImageStyle
}

export const styles: ComponentStaticStyles =
  StyleSheet.create<ComponentStaticStyles>({
    baseImage: { alignSelf: "stretch" },
    horizontalImage: { flex: 1, minWidth: 0 },
  })
