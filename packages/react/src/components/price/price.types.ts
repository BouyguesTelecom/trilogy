import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../text/text.types"

export enum PriceSize {
  base = "base",
  md = "md",
  lg = "lg",
  xl = "xl",
  xxl = "xxl",
  xxxl = "xxxl",
  xxxxl = "xxxxl",
}

export enum PriceVariant {
  default = "default",
  inline = "inline",
}

/** How the cents of an amount are displayed. */
export enum PriceCents {
  auto = "auto",
  always = "always",
  never = "never",
}

export interface PriceUiProps {
  /** Selects the size. Values: `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, `xxxxl`. Default: `xxl`. */
  size?: PriceSize | `${PriceSize}`
  /** Selects the layout. `default` stacks the cents and the period next to the amount; `inline` puts everything on one line. Values: `default`, `inline`. Default: `default`. */
  variant?: PriceVariant | `${PriceVariant}`
  /** Selects the price color. Values: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: `primary`. */
  color?: TextColor | `${TextColor}`
}

export interface PriceProps
  extends PriceUiProps, AccessibilityProps, CommonProps {
  /** Amount to display, for example `24.99`. Only the integer part and two digits of cents are used. */
  amount: number
  /** Former amount, displayed struck through before the amount. */
  oldAmount?: number
  /** Text displayed above the price, for example `From`. */
  label?: string
  /** Controls the cents. `auto` shows them when the amount has some, `always` shows them even when they are `00` or `01`, `never` hides them and shows the integer part only. Values: `auto`, `always`, `never`. Default: `auto`. */
  cents?: PriceCents | `${PriceCents}`
  /** Billing period displayed after the price as `/<period>`, for example `month`. */
  period?: string
  /** Reference displayed next to the cents, for example `(1)` for a footnote. */
  mention?: string
  /** Currency symbol displayed between the integer part and the cents. Default: `€`. */
  currency?: string
}
