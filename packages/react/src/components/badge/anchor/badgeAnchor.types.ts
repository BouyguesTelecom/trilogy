import type { CommonProps } from "@/interfaces/commonProps"

export enum BadgeAnchorPlacement {
  topLeft = "top-left",
  topRight = "top-right",
  bottomLeft = "bottom-left",
  bottomRight = "bottom-right",
}
export interface BadgeAnchorUiProps {
  /** Corner of the wrapped element where the Badge sits; defaults to `top-right`. */
  placement?: BadgeAnchorPlacement | `${BadgeAnchorPlacement}`
}
export interface BadgeAnchorProps extends BadgeAnchorUiProps, CommonProps {}
