import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export interface InputRuleUiProps {
  /** Whether the requirement is satisfied: a check mark in the success color when true, a cross in the secondary color otherwise. Default: `false`. */
  valid?: boolean
}

export interface InputRuleProps
  extends InputRuleUiProps, AccessibilityProps, CommonProps {
  /** Additional data attributes on the rendered requirement. */
  dataAttribute?: Record<string, string | boolean | number>
  /** Text announced after the rule when it is satisfied, so the state is not conveyed by the icon and color alone. Default: `Met`. */
  validLabel?: string
  /** Text announced after the rule when it is not satisfied. Default: `Not met`. */
  invalidLabel?: string
  /** Icon of this rule when it is `valid`, replacing the check mark and the `validIcon` of its `InputRules`. Decorative: hidden from assistive technologies. On Native, give text as a `Text`. */
  validIcon?: ReactNode
  /** Icon of this rule when it is not `valid`, replacing the cross and the `invalidIcon` of its `InputRules`. Decorative: hidden from assistive technologies. On Native, give text as a `Text`. */
  invalidIcon?: ReactNode
}
