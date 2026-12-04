import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export enum StepStatus {
  information = "information",
  warning = "warning",
  success = "success",
  error = "error",
}

export interface StepUiProps {
  /** Colors the step with a status color, whatever its position. Values: `information`, `warning`, `success`, `error`. Default: unset, the step is dark blue when it is the active step or comes before it, grey otherwise. */
  status?: StepStatus | `${StepStatus}`
}

/** Props for one step of a stepper. Its children are not rendered in the step: `Steps` shows them above the bars while this step is the active one, as the label of the step. */
export interface StepProps
  extends StepUiProps, AccessibilityProps, CommonProps {}
