import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../../text/text.types"

export interface ProgressBarItemUiProps {
  /** Selects the segment color with the text colors: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: by position, `primary`, `information`, `success`, `warning`, `accent`, `error`, `brand` then `secondary`. */
  color?: TextColor | `${TextColor}`
}

/** Props for one segment of a progress bar. Several items stack. */
export interface ProgressBarItemProps
  extends ProgressBarItemUiProps, CommonProps {
  /** Size of the segment on the scale of the bar. Items below 0 count as 0 and the total never goes past `max`. */
  value: number
}
