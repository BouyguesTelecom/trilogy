import type { ViewStyle } from "react-native"

import { makeStyle } from "@/hooks/useMakeStyle.native"

type StepperStyles = { root: { view: ViewStyle } }

export const useStepperStyles: () => StepperStyles = makeStyle((theme) => ({
  root: {
    view: { alignSelf: "stretch", gap: theme.spacings.spacingXxs },
  },
}))
