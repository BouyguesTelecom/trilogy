import type { TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type ProgressCircleContentFixedStyles = { content: ViewStyle }

export const styles: ProgressCircleContentFixedStyles = StyleSheet.create({
  content: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, object>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(Object.keys(modes.colors).map((mode) => [mode, {}])),
  ])
) as Record<string, Record<TrilogyThemeMode, object>>
