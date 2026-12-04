import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

/** Identifies a tab and its panel: a string, or the position of the tab (from 0) when it has no `value`. */
export type TabValue = string | number

export interface TabsProps extends CommonProps {
  /** Controls the selected tab, by its `value`. */
  value?: TabValue
  /** Initially selected tab when uncontrolled. Default: `0`, the first tab. */
  defaultValue?: TabValue
  /** Reports the `value` of the tab that was chosen, then the click, press or key press that chose it. Not called for the tab that is already selected. */
  onValueChange?: (value: TabValue, event: InteractionEvent) => void
}
