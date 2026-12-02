import { createContext, useContext, type Context } from "react"

export interface PopoverOutsideTouch {
  pageX: number
  pageY: number
}

export type PopoverOutsideTouchHandler = (touch: PopoverOutsideTouch) => void

export interface PopoverPortalRegistry {
  registerOutsideTouchHandler: (
    handler: PopoverOutsideTouchHandler
  ) => () => void
}

export const PopoverPortalRegistryContext: Context<PopoverPortalRegistry | null> =
  createContext<PopoverPortalRegistry | null>(null)

export function usePopoverPortalRegistry(): PopoverPortalRegistry {
  const value = useContext(PopoverPortalRegistryContext)
  if (!value) {
    throw new Error(
      "Wrap the app root with PopoverPortalProvider to use Popover on Native"
    )
  }
  return value
}
