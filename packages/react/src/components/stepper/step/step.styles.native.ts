import type { ActiveTrilogyTheme, TrilogyThemeMode } from "@/constants/theme"
import themes from "@trilogy-react/constants/theme/theme"
import { StyleSheet, type ViewStyle } from "react-native"

import { StepStatus } from "./step.types"

type StepFixedStyles = { step: ViewStyle; fill: ViewStyle }

type StepStyles = {
  step: ViewStyle
  fill: ViewStyle
} & Record<StepStatus, ViewStyle>

export const styles: StepFixedStyles = StyleSheet.create({
  step: { flex: 1, overflow: "hidden" },
  fill: { position: "absolute", top: 0, bottom: 0, left: 0 },
})

export const themedStyles: Record<
  string,
  Record<TrilogyThemeMode, StepStyles>
> = Object.fromEntries(
  Object.entries(themes).map(([themeName, modes]) => [
    themeName,
    Object.fromEntries(
      Object.entries(modes.colors).map(([mode, colors]) => {
        const theme = { ...modes, colors } as ActiveTrilogyTheme
        return [
          mode,
          StyleSheet.create<StepStyles>({
            step: {
              height: theme.borderWidths.borderWidthLg,
              borderRadius: theme.radius.radiusFull,
              backgroundColor: theme.colors.borderPrimary,
            },
            fill: { backgroundColor: theme.colors.backgroundSecondary },
            [StepStatus.information]: {
              backgroundColor: theme.colors.backgroundInformation,
            },
            [StepStatus.warning]: {
              backgroundColor: theme.colors.backgroundWarning,
            },
            [StepStatus.success]: {
              backgroundColor: theme.colors.backgroundSuccess,
            },
            [StepStatus.error]: {
              backgroundColor: theme.colors.backgroundError,
            },
          }),
        ]
      })
    ),
  ])
) as Record<string, Record<TrilogyThemeMode, StepStyles>>
