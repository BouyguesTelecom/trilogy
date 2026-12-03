import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

/** Props for an independently expandable accordion item. */
export interface AccordionItemProps extends CommonProps {
  /** Controls whether this item is open. */
  open?: boolean
  /** Sets the initial open state when uncontrolled. Defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change with the next value, then the event that caused it (`undefined` for a timer, hardware back or a controlled value). */
  onOpenChange?: (open: boolean, event?: InteractionEvent) => void
  /** Prevents the item from being toggled. Defaults to false. */
  disabled?: boolean
}
