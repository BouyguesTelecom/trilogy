import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export interface SegmentedControlUiProps {
  /** Turns every item off: no item can be selected and the control is dimmed. Default: `false`. */
  disabled?: boolean
}

export interface SegmentedControlProps
  extends SegmentedControlUiProps, AccessibilityProps, CommonProps {
  /** Controls the selected item, by its `value`. */
  value?: string
  /** Initially selected item when uncontrolled. Nothing is selected without it. */
  defaultValue?: string
  /** Reports the `value` of the item that was chosen, then the click, press or key press that chose it. Not called for the item that is already selected. */
  onValueChange?: (value: string, event: InteractionEvent) => void
}
