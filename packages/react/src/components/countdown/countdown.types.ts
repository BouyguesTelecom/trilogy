import type { BackgroundColors } from "@/interfaces/backgroundColors"
import type { CommonProps } from "@/interfaces/commonProps"

export enum CountdownSize {
  default = "default",
  small = "small",
}

export enum CountdownFormat {
  DAY_HOUR_MIN_SEC = "dd-hh-mm-ss",
  HOUR_MIN_SEC = "hh-mm-ss",
  MIN_SEC = "mm-ss",
  SEC = "ss",
  DAY = "dd",
  DAY_HOUR = "dd-hh",
  DAY_HOUR_MIN = "dd-hh-mm",
}

export interface CountdownUiProps {
  /** Selects the display size. Defaults to `default`. */
  size?: CountdownSize | `${CountdownSize}`
  /** Selects the visible units. Defaults to `dd-hh-mm-ss`. */
  format?: CountdownFormat | `${CountdownFormat}`
  /** Overrides the default accent-subtle background with a semantic token. */
  background?: BackgroundColors | `${BackgroundColors}`
}

export interface CountdownProps extends CountdownUiProps, CommonProps {
  /** Date and time at which the countdown reaches zero. */
  deadline: Date
  /** Sets the accessible name of the timer, announced by screen readers. Defaults to `Countdown`. */
  label?: string
}
