import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

export enum SliderSize {
  default = "default",
  small = "small",
}

export interface SliderMark {
  /** Value on the slider where the mark is displayed. */
  value: number
  /** Text shown below the track; defaults to the value. */
  label?: string
}

export interface SliderUiProps {
  /** Track thickness: `default` (8px) or `small` (4px). Default: `default`. */
  size?: SliderSize | `${SliderSize}`
  /** Prevents interaction and applies disabled styling. Default: `false`. */
  disabled?: boolean
}

export interface SliderProps
  extends SliderUiProps, AccessibilityProps, CommonProps {
  /** Controls the thumb values; one thumb per item, in ascending order. */
  value?: number[]
  /** Initial thumb values when uncontrolled; defaults to `[min]`. Add items to get a range or more thumbs. */
  defaultValue?: number[]
  /** Reports the new values while a thumb moves. */
  onValueChange?: (value: number[]) => void
  /** Reports the final values when a drag ends or a key is pressed. */
  onValueCommit?: (value: number[]) => void
  /** Lowest value; defaults to 0. */
  min?: number
  /** Highest value; defaults to 100. */
  max?: number
  /** Increment between two values; defaults to 1. */
  step?: number
  /** Minimum number of steps between two thumbs; defaults to 0. */
  minStepsBetweenThumbs?: number
  /** Visible label above the track; it names the slider for assistive technologies. */
  label?: string
  /** Values displayed below the track. */
  marks?: SliderMark[]
  /** Accessible name of each thumb, in order; defaults to the label followed by the thumb number when there are several thumbs. */
  thumbLabels?: string[]
  /** Builds the spoken text of a thumb value, for example with a unit; defaults to the number. */
  getValueText?: (value: number, index: number) => string
  /** Form field name: one hidden input per thumb is rendered on Web. Ignored on Native. */
  name?: string
}
