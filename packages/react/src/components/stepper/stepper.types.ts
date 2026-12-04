import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { StepStatus } from "./step/step.types"

export interface StepperProps extends CommonProps, AccessibilityProps {
  /** Position of the active step, from 1. The active step and the steps before it are dark blue, and the label of the active step is shown above the bars. Default: `1`. */
  value?: number
  /** Builds the visible step counter; defaults to `Step <step> of <count>`. */
  getLabelText?: (step: number, count: number) => string
  /** Builds the accessible name of a step from its position, the number of steps and its status. Default: `Step <position> of <count>`, followed by the status when there is one. */
  stepLabel?: (
    step: number,
    count: number,
    status?: StepStatus | `${StepStatus}`
  ) => string
}
