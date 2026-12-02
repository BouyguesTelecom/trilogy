import type { CommonProps } from "@/interfaces/commonProps"

export interface PopoverProps extends CommonProps {
  /** Controls the content visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change. */
  onOpenChange?: (open: boolean) => void
}
