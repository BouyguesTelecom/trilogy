import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { OnClickProps } from "@/interfaces/onClickProps"

/** Side of the trigger where the popover content is forced to open. */
export enum PopoverPlacement {
  top = "top",
  right = "right",
  bottom = "bottom",
  left = "left",
}

export interface PopoverProps extends CommonProps, OnClickProps {
  /** Controls the content visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change with the next value, then the event that caused it (`undefined` for a timer, hardware back or a controlled value). */
  onOpenChange?: (open: boolean, event?: InteractionEvent) => void
  /** Forces the side of the trigger where the content opens. Values: `top`, `right`, `bottom`, `left`. Default: automatic, below the trigger and flipped above when there is no room. */
  placement?: PopoverPlacement | `${PopoverPlacement}`
}
