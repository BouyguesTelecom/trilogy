import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

/** Props accepted by the reusable sample text component. */
export interface SampleProps extends AccessibilityProps, CommonProps {
  /** Example or supplementary text. */
  children?: ReactNode
}
