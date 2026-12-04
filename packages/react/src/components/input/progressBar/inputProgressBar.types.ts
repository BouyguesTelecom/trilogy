import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export interface InputProgressBarProps extends AccessibilityProps, CommonProps {
  /** Number of satisfied requirements, on the scale from 0 to `max`. Inside an `InputSecurity`, it defaults to the number of `valid` rules; otherwise `0`. The color follows it: `error` up to half, `warning` below the total, `success` when complete. */
  value?: number
  /** Total number of requirements, the highest value of the scale. Inside an `InputSecurity`, it defaults to the number of rules; otherwise `100`. */
  max?: number
}
