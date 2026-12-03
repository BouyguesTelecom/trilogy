import type { ReactNode } from "react"
import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import type { OnClickProps } from "@/interfaces/onClickProps"

/** Offsets, in pixels, of the Fab from the edges of its positioned parent (or of the screen with `fixed`). */
export interface FabPlacement {
  top?: number
  right?: number
  bottom?: number
  left?: number
}

export interface FabUiProps {
  /** Shows the label next to the icon. Controls the expansion when set; otherwise the Fab expands on hover or focus on Web and on long press on Native. Default: `false`. */
  extended?: boolean
  /** Prevents activation and applies disabled styling. Default: `false`. */
  disabled?: boolean
}

export interface FabProps
  extends FabUiProps, AccessibilityProps, CommonProps, OnClickProps {
  /** Initial expansion when uncontrolled. Default: `false`. */
  defaultExtended?: boolean
  /** Reports a requested expansion change with the next value, then the event that caused it. The event is `undefined` when a `delay` or `timeout` timer causes the change. */
  onExtendedChange?: (extended: boolean, event?: InteractionEvent) => void
  /** Always visible content, usually an icon. */
  icon?: ReactNode
  /** Edge offsets that position the Fab absolutely inside its closest positioned parent, or in the screen with `fixed`, for example `{ bottom: 16, right: 16 }`. Default: not positioned, the Fab stays in the normal flow. */
  placement?: FabPlacement
  /** Pins the Fab to the screen so it stays in place while the content scrolls: `position: fixed` on Web, and the overlay portal on Native, which requires `OverlayPortalProvider` at the application root. Applies with `placement`. Default: `false`. */
  fixed?: boolean
  /** Milliseconds before the label expands after a hover or focus on Web, or the long-press duration on Native. Default: no delay on Web, 500 on Native. */
  delay?: number
  /** Milliseconds after which an expanded Fab collapses by itself. Default: stays expanded until the pointer leaves or focus moves away on Web, and until the next tap on Native. */
  timeout?: number
}
