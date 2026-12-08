import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import { HelpStatus as ControlStatus } from "../help/help.types"

export { HelpStatus as ControlStatus } from "../help/help.types"

/** Props accepted by the reusable form control frame. */
export interface ControlProps extends AccessibilityProps, CommonProps {
  /** Content rendered inside the control frame. */
  children?: ReactNode
  /** Visual validation status. */
  status?: ControlStatus | `${ControlStatus}`
  /** Uses the disabled control border. */
  disabled?: boolean
  /** Shows the control in its focused state. Native only. */
  focused?: boolean
  /** Indicates that a textarea counter is positioned inside the frame. */
  counter?: boolean
}
