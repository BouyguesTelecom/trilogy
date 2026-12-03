import type { CommonProps } from "@/interfaces/commonProps"

import type { TextColor } from "../../text/text.types"

export interface ProgressCircleItemUiProps {
  /** Selects the arc color with the text colors: `primary`, `secondary`, `information`, `accent`, `success`, `warning`, `error`, `brand`, `inverse`. Default: by position, `primary`, `information`, `success`, `warning`, `accent`, `error`, `brand` then `secondary`. */
  color?: TextColor | `${TextColor}`
}

/** Props for one arc of a progress circle. Several items stack around the ring. `style` and `className` are not available: the arc is drawn by the ring. */
export interface ProgressCircleItemProps
  extends ProgressCircleItemUiProps, Pick<CommonProps, "id" | "testId"> {
  /** Size of the arc on the scale of the circle. Items below 0 count as 0 and the total never goes past `max`. */
  value: number
}
