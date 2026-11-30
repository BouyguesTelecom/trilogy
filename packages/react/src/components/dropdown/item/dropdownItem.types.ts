import type { CommonProps } from "@/interfaces/commonProps"

export interface DropdownItemProps extends CommonProps {
  /** Marks the current selection. Defaults to false. */
  active?: boolean
  /** Prevents selection. Defaults to false. */
  disabled?: boolean
  /** Called when this item is selected. */
  onSelect?: () => void
}
