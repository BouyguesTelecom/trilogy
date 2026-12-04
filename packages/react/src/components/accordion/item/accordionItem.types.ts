import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

/** Props for an independently expandable accordion item. */
export interface AccordionItemProps extends CommonProps, OnClickProps {
  /** Controls whether this item is open. */
  open?: boolean
  /** Sets the initial open state when uncontrolled. Defaults to false. */
  defaultOpen?: boolean
  /** Prevents the item from being toggled. Defaults to false. */
  disabled?: boolean
}
