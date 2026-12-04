import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { BackgroundColors } from "@/interfaces/backgroundColors"
import type { CommonProps } from "@/interfaces/commonProps"
import type { OnClickProps } from "@/interfaces/onClickProps"

export enum BadgeSize {
  default = "default",
  small = "small",
}
export enum BadgePlacement {
  topLeft = "top-left",
  topRight = "top-right",
  bottomLeft = "bottom-left",
  bottomRight = "bottom-right",
}
export interface BadgeUiProps {
  /** Fixed size: `default` (24px high) or `small` (16px high); defaults to `default`. */
  size?: BadgeSize | `${BadgeSize}`
  /** Semantic background color; defaults to `secondary`. The text is the default color on a light background, white otherwise. */
  background?: BackgroundColors | `${BackgroundColors}`
  /** Corner of the wrapped element. Defaults to `top-right`. */
  placement?: BadgePlacement | `${BadgePlacement}`
}
export interface BadgeProps
  extends BadgeUiProps, CommonProps, AccessibilityProps, OnClickProps {
  /** Content of the badge; children are the element it overlays. */
  label?: ReactNode
}
