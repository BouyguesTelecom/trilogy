import { createContext, useContext, type Context, type RefObject } from "react"

export const PopoverAnchorContext: Context<RefObject<HTMLElement | null> | null> =
  createContext<RefObject<HTMLElement | null> | null>(null)

export function usePopoverAnchor(): RefObject<HTMLElement | null> {
  const value = useContext(PopoverAnchorContext)
  if (!value) throw new Error("Popover parts must be inside a Popover")
  return value
}
