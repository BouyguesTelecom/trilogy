import type { TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

type TimelineFixedStyles = { vertical: ViewStyle; horizontal: ViewStyle }

export const styles: TimelineFixedStyles = StyleSheet.create({
  vertical: { flexDirection: "column" },
  horizontal: { flexDirection: "row" },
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
