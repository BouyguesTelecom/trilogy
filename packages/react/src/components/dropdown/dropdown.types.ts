import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

export interface DropdownProps extends CommonProps, OnClickProps {
  /** Controls the menu visibility. */
  open?: boolean
  /** Initial visibility when uncontrolled; defaults to false. */
  defaultOpen?: boolean
  /** Reports a requested visibility change. */
  onOpenChange?: (open: boolean) => void
  /** Locks page scrolling while open; defaults to true on Web and false on Native. */
  scrollLock?: boolean
}
