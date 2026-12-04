import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

import { StepStatus } from "./step.types"

type StepStyles = {
  step: { view: ViewStyle; fill: ViewStyle }
  fillColor: Record<"reached" | StepStatus, ViewStyle>
}

export const useStepStyles: () => StepStyles = makeStyle((theme) => ({
  step: {
    view: {
      flex: 1,
      height: theme.borderWidths.borderWidthLg,
      overflow: "hidden",
      borderRadius: theme.radius.radiusFull,
      backgroundColor: theme.colors.borderPrimary,
    },
    fill: { position: "absolute", top: 0, bottom: 0, left: 0 },
  },
  fillColor: {
    reached: { backgroundColor: theme.colors.backgroundSecondary },
    [StepStatus.information]: {
      backgroundColor: theme.colors.backgroundInformation,
    },
    [StepStatus.warning]: { backgroundColor: theme.colors.backgroundWarning },
    [StepStatus.success]: { backgroundColor: theme.colors.backgroundSuccess },
    [StepStatus.error]: { backgroundColor: theme.colors.backgroundError },
  },
}))
