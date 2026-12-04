import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

/** Identifies a tab and its panel: a string, or the position of the tab (from 0) when it has no `value`. */
export type TabValue = string | number

export interface TabsProps extends CommonProps {
  /** Controls the selected tab, by its `value`. */
  value?: TabValue
  /** Initially selected tab when uncontrolled. Default: `0`, the first tab. */
  defaultValue?: TabValue
  /** Reports the selected tab's value, then the click, press or key event that chose it. Not called for the already selected tab. */
  onChange?: (value: TabValue, event: InteractionEvent) => void
}
