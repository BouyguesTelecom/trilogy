import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export enum HelpStatus {
  success = "success",
  warning = "warning",
  error = "error",
}

/** Props accepted by the reusable form help component. */
export interface HelpProps extends AccessibilityProps, CommonProps {
  /** Help text or inline content. */
  children?: ReactNode
  /** Semantic validation status; unset by default. */
  status?: HelpStatus | `${HelpStatus}`
  /** Uses the disabled text color. Defaults to false. */
  disabled?: boolean
}
