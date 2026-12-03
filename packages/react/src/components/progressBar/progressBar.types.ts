import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../text/text.types"

export interface ProgressBarUiProps {
  /** Selects the fill color of the `value` shorthand with the text colors: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: `primary`. Items set their own color. */
  color?: TextColor | `${TextColor}`
}

export interface ProgressBarProps
  extends ProgressBarUiProps, AccessibilityProps, CommonProps {
  /** Shorthand for a single segment: size of the bar on the scale, without `ProgressBarItems`. Ignored when the bar has `ProgressBarItems`. */
  value?: number
  /** Lowest value of the scale; defaults to 0. The bar starts at `min`. */
  min?: number
  /** Highest value of the scale; defaults to 100. The total of the items never goes past it. */
  max?: number
  /** Builds the displayed and spoken text of the current value, for example with a unit; receives the current value and `max`. Defaults to the number. */
  getValueText?: (value: number, max: number) => string
}
