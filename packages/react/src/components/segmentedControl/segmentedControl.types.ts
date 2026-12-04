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
  /** Reports the selected item's value, then the click, press or key event that chose it. Not called for the already selected item. */
  onChange?: (value: string, event: InteractionEvent) => void
}
