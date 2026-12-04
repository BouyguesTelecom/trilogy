import type { CommonProps } from "@/interfaces/commonProps"

import type { TabValue } from "../tabs.types"

/** Props for the panel of one tab. Its `id` is generated: it links the panel to its tab. */
export interface TabPanelProps extends Omit<CommonProps, "id"> {
  /** The `value` of the tab that shows this panel. Default: the position of the panel, from 0, which is the tab at the same position. */
  value?: TabValue
}
