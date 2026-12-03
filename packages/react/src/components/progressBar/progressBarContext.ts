import { createContext, useContext, type Context, type ReactNode } from "react"

import type { TextColor } from "../text/text.types"

export interface ProgressBarItemState {
  /** Share of the scale taken by the item, between 0 and 1. */
  ratio: number
  color: TextColor | `${TextColor}`
}

export interface ProgressBarState {
  labelId: string
  hasLabel: boolean
  /** Plain text of the label, used to name the bar on Native. */
  labelText: string
  accessibilityLabel?: string
  min: number
  max: number
  /** Current value on the scale: `min` plus the size of every item. */
  total: number
  valueText?: string
  /** Text of the current value, shown by `ProgressBarValue`. */
  text: ReactNode
  /** State of each item, in the order they are written. */
  items: ProgressBarItemState[]
}

export const ProgressBarContext: Context<ProgressBarState | null> =
  createContext<ProgressBarState | null>(null)

export const ProgressBarItemContext: Context<ProgressBarItemState | null> =
  createContext<ProgressBarItemState | null>(null)

export function useProgressBar(): ProgressBarState {
  const context = useContext(ProgressBarContext)
  if (!context)
    throw new Error("ProgressBar parts must be inside a ProgressBar")
  return context
}

export function useProgressBarItem(): ProgressBarItemState {
  const context = useContext(ProgressBarItemContext)
  if (!context)
    throw new Error(
      "ProgressBarItem must be a direct child of ProgressBarItems"
    )
  return context
}
