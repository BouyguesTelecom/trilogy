import type { ElementType } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

import type { TextColor, TextSize } from "../text/text.types"

export interface LinkUiProps {
  /** Selects the text size. Values: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, `xxxxl`. Default: inherits the size of the surrounding text. */
  size?: TextSize | `${TextSize}`
  /** Selects the link color. Values: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: `primary`. */
  color?: TextColor | `${TextColor}`
}

export interface LinkProps
  extends LinkUiProps, AccessibilityProps, CommonProps, OnClickProps {
  /** Sets the link destination: an URL opened by the browser on Web and by `Linking` on Native. */
  href?: string
  /** Sets the router destination handed to `routerLink`; without `routerLink` it is used as `href`. */
  to?: string
  /** Supplies the router link component: it receives `to` on Web and `href` on Native. */
  routerLink?: ElementType
  /** Opens the destination in a new tab with `target="_blank"` and `rel="noopener noreferrer"`. Default: `false`. */
  blank?: boolean
}
