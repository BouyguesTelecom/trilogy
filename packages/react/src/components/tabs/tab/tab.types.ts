import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { TabValue } from "../tabs.types"

export interface TabUiProps {
  /** Prevents the tab from being selected and dims it. Default: `false`. */
  disabled?: boolean
}

/** Props for one tab of a tab list. Its `id` is generated: it links the tab to its panel. */
export interface TabProps
  extends TabUiProps, AccessibilityProps, Omit<CommonProps, "id"> {
  /** Identifies the tab: it is what `Tabs` reports, what its `value` selects and what links the tab to its panel. Default: the position of the tab, from 0. */
  value?: TabValue
}
