import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export enum SwitchLabelPlacement {
  left = "left",
  right = "right",
}

export interface SwitchUiProps {
  /** Side of the control where the label sits: `left` puts it before the control, `right` after it. Values: `left`, `right`. Default: `right`. */
  labelPlacement?: SwitchLabelPlacement | `${SwitchLabelPlacement}`
  /** Makes the switch take the full width of its container, with the label and the control at the two ends and the gap as a minimum. Default: `false`. */
  fullWidth?: boolean
}

export interface SwitchProps
  extends SwitchUiProps, AccessibilityProps, CommonProps {
  /** Label of the switch, a bold `Label` linked to the control that names it and turns it on or off when it is clicked. Optional: without it, name the switch with `accessibilityLabel`. */
  label?: ReactNode
  /** Whether the switch is on, for a controlled switch. Use `defaultChecked` for an uncontrolled one. */
  checked?: boolean
  /** Whether the switch is initially on, for an uncontrolled switch. Default: `false`. */
  defaultChecked?: boolean
  /** Prevents the user from turning the switch on or off and applies disabled styling. Default: `false`. */
  disabled?: boolean
  /** Reports a requested checked-state change with the next value, then the causing event. */
  onChange?: (checked: boolean, event: InteractionEvent) => void
}
