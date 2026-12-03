import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../text/text.types"

export enum ProgressCircleSize {
  small = "small",
  default = "default",
  large = "large",
}

export interface ProgressCircleUiProps {
  /** Selects the diameter of the circle and the size of its text: `small` (80px), `default` (120px) or `large` (160px). Default: `default`. */
  size?: ProgressCircleSize | `${ProgressCircleSize}`
  /** Selects the arc color of the `value` shorthand with the text colors: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: `primary`. Items set their own color. */
  color?: TextColor | `${TextColor}`
}

export interface ProgressCircleProps
  extends ProgressCircleUiProps, AccessibilityProps, CommonProps {
  /** Shorthand for a single arc: size of the arc on the scale, without `ProgressCircleItems`. Ignored when the circle has `ProgressCircleItems`. */
  value?: number
  /** Lowest value of the scale; defaults to 0. The ring starts at `min`. */
  min?: number
  /** Highest value of the scale; defaults to 100. The total of the items never goes past it. */
  max?: number
  /** Builds the displayed and spoken text of the current value, for example with a unit; receives the current value and `max`. Defaults to the number. */
  getValueText?: (value: number, max: number) => string
}
