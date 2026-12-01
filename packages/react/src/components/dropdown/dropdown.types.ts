import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

export interface DropdownProps extends CommonProps, OnClickProps {
  /** Controls the menu visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change. */
  onOpenChange?: (open: boolean) => void
  /** Prevents page scrolling while the menu is open on Web; defaults to true. Set false to opt out. */
  scrollLock?: boolean
}
