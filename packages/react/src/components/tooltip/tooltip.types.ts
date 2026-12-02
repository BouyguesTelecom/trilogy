import type { CommonProps } from "@/interfaces/commonProps"

/** Side of the trigger where the tooltip content opens. */
export enum TooltipPlacement {
  top = "top",
  right = "right",
  bottom = "bottom",
  left = "left",
}

export interface TooltipProps extends CommonProps {
  /** Controls the content visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change. */
  onOpenChange?: (open: boolean) => void
  /** Side of the trigger where the content opens. Values: `top`, `right`, `bottom`, `left`. Default: `bottom`. */
  placement?: TooltipPlacement | `${TooltipPlacement}`
  /** Milliseconds before the content opens after a hover or focus on Web, or the long-press duration on Native. Default: no delay on Web, 500 on Native. */
  delay?: number
  /** Milliseconds after which an open content closes by itself. Default: stays open until dismissed. */
  timeout?: number
}
