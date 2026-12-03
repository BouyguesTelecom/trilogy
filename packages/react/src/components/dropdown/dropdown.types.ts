import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { OnClickProps } from "@/interfaces/onClickProps"

export interface DropdownProps extends CommonProps, OnClickProps {
  /** Controls the menu visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change with the next value, then the event that caused it (`undefined` for a timer, hardware back or a controlled value). */
  onOpenChange?: (open: boolean, event?: InteractionEvent) => void
  /** Locks page scrolling while open; defaults to true on Web and false on Native. */
  scrollLock?: boolean
}
