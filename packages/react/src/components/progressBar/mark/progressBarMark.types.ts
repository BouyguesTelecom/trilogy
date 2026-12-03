import type { CommonProps } from "@/interfaces/commonProps"

/** Props for one mark below a progress bar, placed on the scale of the bar. */
export interface ProgressBarMarkProps extends CommonProps {
  /** Value on the scale where the mark is displayed, between `min` and `max`. */
  value: number
}
