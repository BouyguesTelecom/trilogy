import type { CommonProps } from "@/interfaces/commonProps"

/** Side of the trigger where the popover content is forced to open. */
export enum PopoverDirection {
  top = "top",
  right = "right",
  bottom = "bottom",
  left = "left",
}

export interface PopoverProps extends CommonProps {
  /** Controls the content visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change. */
  onOpenChange?: (open: boolean) => void
  /** Forces the side of the trigger where the content opens. Values: `top`, `right`, `bottom`, `left`. Default: automatic, below the trigger and flipped above when there is no room. */
  direction?: PopoverDirection | `${PopoverDirection}`
}
