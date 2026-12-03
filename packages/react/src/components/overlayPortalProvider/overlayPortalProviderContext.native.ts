import { createContext, useContext, type Context } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export interface OverlayOutsideTouch {
  pageX: number
  pageY: number
  /** The touch event that happened outside the overlay. */
  event: InteractionEvent
}

export type OverlayOutsideTouchHandler = (touch: OverlayOutsideTouch) => void

export interface OverlayPortalRegistry {
  registerOutsideTouchHandler: (
    handler: OverlayOutsideTouchHandler
  ) => () => void
}

export const OverlayPortalRegistryContext: Context<OverlayPortalRegistry | null> =
  createContext<OverlayPortalRegistry | null>(null)

export function useOverlayPortalRegistry(): OverlayPortalRegistry {
  const value = useContext(OverlayPortalRegistryContext)
  if (!value) {
    throw new Error(
      "Wrap the app root with OverlayPortalProvider to use Dropdown or Popover on Native"
    )
  }
  return value
}
