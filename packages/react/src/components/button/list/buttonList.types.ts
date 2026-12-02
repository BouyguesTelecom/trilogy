import { AccessibilityProps } from "@/interfaces/accessibilityProps"
import { CommonProps } from "@/interfaces/commonProps"

export enum ButtonListAlignItems {
  center = "center",
  flexStart = "flex-start",
  flexEnd = "flex-end",
  stretch = "stretch",
}

export enum ButtonListJustifyContent {
  center = "center",
  flexStart = "flex-start",
  flexEnd = "flex-end",
  spaceBetween = "space-between",
  spaceAround = "space-around",
}

export enum ButtonListOrientation {
  horizontal = "horizontal",
  vertical = "vertical",
}

export enum ButtonListWrap {
  wrap = "wrap",
  nowrap = "nowrap",
}

export interface ButtonListUiProps {
  /** Aligns children on the cross axis. Values: `center`, `flex-start`, `flex-end`, `stretch`. Defaults: `center` on Web, `stretch` on Native. */
  alignItems?: ButtonListAlignItems | `${ButtonListAlignItems}`
  /** Distributes children on the main axis. Values: `center`, `flex-start`, `flex-end`, `space-between`, `space-around`. Defaults: `center` on Web, `flex-start` on Native. */
  justifyContent?: ButtonListJustifyContent | `${ButtonListJustifyContent}`
  /** Sets the layout axis. Values: `vertical`, `horizontal`. Default: `vertical` on both platforms. */
  orientation?: ButtonListOrientation | `${ButtonListOrientation}`
}

export interface ButtonListProps
  extends ButtonListUiProps, AccessibilityProps, CommonProps {
  /** Controls whether children wrap. Values: `wrap`, `nowrap`. Default: `nowrap` on both platforms. */
  wrap?: ButtonListWrap | `${ButtonListWrap}`
}
