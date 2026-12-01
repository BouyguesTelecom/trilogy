import { createContext, useContext, type Context } from "react"

export interface DropdownOutsideTouch {
  pageX: number
  pageY: number
}

export type DropdownOutsideTouchHandler = (touch: DropdownOutsideTouch) => void

export interface DropdownPortalRegistry {
  registerOutsideTouchHandler: (
    handler: DropdownOutsideTouchHandler
  ) => () => void
}

export const DropdownPortalRegistryContext: Context<DropdownPortalRegistry | null> =
  createContext<DropdownPortalRegistry | null>(null)

export function useDropdownPortalRegistry(): DropdownPortalRegistry {
  const value = useContext(DropdownPortalRegistryContext)
  if (!value) {
    throw new Error(
      "Wrap the app root with DropdownPortalProvider to use Dropdown on Native"
    )
  }
  return value
}
