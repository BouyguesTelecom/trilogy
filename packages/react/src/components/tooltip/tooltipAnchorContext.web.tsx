import { createContext, useContext, type Context, type RefObject } from "react"

export const TooltipAnchorContext: Context<RefObject<HTMLElement | null> | null> =
  createContext<RefObject<HTMLElement | null> | null>(null)

export function useTooltipAnchor(): RefObject<HTMLElement | null> {
  const value = useContext(TooltipAnchorContext)
  if (!value) throw new Error("Tooltip parts must be inside a Tooltip")
  return value
}
