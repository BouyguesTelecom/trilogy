import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

/** Props for the list of requirements of an input; its children are `InputRule` elements. */
export interface InputRulesProps extends AccessibilityProps, CommonProps {
  /** Icon of every rule that is `valid`, replacing the check mark; an `InputRule` can still set its own. Decorative: hidden from assistive technologies. On Native, give text as a `Text`. */
  validIcon?: ReactNode
  /** Icon of every rule that is not `valid`, replacing the cross; an `InputRule` can still set its own. Decorative: hidden from assistive technologies. On Native, give text as a `Text`. */
  invalidIcon?: ReactNode
}
