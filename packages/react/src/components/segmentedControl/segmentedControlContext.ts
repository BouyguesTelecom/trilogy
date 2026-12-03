import { createContext, useContext, type Context } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

export interface SegmentedControlState {
  /** The selected value, if any. */
  value: string | undefined
  disabled: boolean
  /** Value of the item that takes the tab stop: the selected one, or the first enabled one. */
  tabStop: string | undefined
  select: (value: string, event: InteractionEvent) => void
}

export const SegmentedControlContext: Context<SegmentedControlState | null> =
  createContext<SegmentedControlState | null>(null)

export function useSegmentedControl(): SegmentedControlState {
  const context = useContext(SegmentedControlContext)
  if (!context)
    throw new Error("SegmentedControlItem must be inside a SegmentedControl")
  return context
}
