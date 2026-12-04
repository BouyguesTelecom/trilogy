import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../../text/text.types"

export enum TabListAlign {
  start = "start",
  center = "center",
  end = "end",
}

export interface TabListUiProps {
  /** Places the tabs when they do not fill the width. Values: `start`, `center`, `end`. Default: `center`. */
  align?: TabListAlign | `${TabListAlign}`
  /** Makes every tab grow so that together they fill the width. Default: `false`. */
  fullWidth?: boolean
  /** Selects the color of the tabs (text, icon and underline) with the text colors: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Use `inverse` on a dark background. Default: `primary`. */
  color?: TextColor | `${TextColor}`
}

export interface TabListProps
  extends TabListUiProps, AccessibilityProps, CommonProps {
  /** Content of the arrow that scrolls the tabs toward the start, for example an icon. Default: `<`. */
  previousIcon?: ReactNode
  /** Content of the arrow that scrolls the tabs toward the end, for example an icon. Default: `>`. */
  nextIcon?: ReactNode
}
