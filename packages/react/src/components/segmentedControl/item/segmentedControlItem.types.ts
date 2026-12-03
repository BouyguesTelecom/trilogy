import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export interface SegmentedControlItemUiProps {
  /** Prevents this item from being selected and dims it. Default: `false`. */
  disabled?: boolean
}

/** Props for one option of a segmented control. */
export interface SegmentedControlItemProps
  extends SegmentedControlItemUiProps, AccessibilityProps, CommonProps {
  /** Identifies the item: it is what the control reports and what `value` selects. */
  value: string
}
