import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"
import type { CommonProps } from "@/interfaces/commonProps"

export interface DropdownItemProps extends CommonProps {
  /** Marks the current selection. Defaults to false. */
  active?: boolean
  /** Prevents selection. Defaults to false. */
  disabled?: boolean
  /** Called with the event that selected this item. */
  onSelect?: (event: ClickEvent) => void
}
