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

/** Props for one step of a stepper. Its children are shown above the bars by `Stepper` while this step is active. */
export interface StepProps
  extends StepUiProps, AccessibilityProps, CommonProps {}
