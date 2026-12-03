import { createContext, useContext, type Context, type ReactNode } from "react"

import type { TextColor } from "../text/text.types"
import type { ProgressCircleSize } from "./progressCircle.types"
import type { ProgressCircleGeometry } from "./progressCircleSizes"

export interface ProgressCircleItemState {
  /** Share of the ring taken by the arc, between 0 and 1. */
  ratio: number
  /** Where the arc starts on the ring, between 0 and 1. */
  start: number
  color: TextColor | `${TextColor}`
}

export interface ProgressCircleState extends ProgressCircleGeometry {
  size: ProgressCircleSize | `${ProgressCircleSize}`
  accessibilityLabel?: string
  min: number
  max: number
  /** Current value on the scale: `min` plus the size of every item. */
  total: number
  valueText?: string
  /** Text of the current value, shown by `ProgressCircleValue`. */
  text: ReactNode
  /** State of each item, in the order they are written. */
  items: ProgressCircleItemState[]
}

export const ProgressCircleContext: Context<ProgressCircleState | null> =
  createContext<ProgressCircleState | null>(null)

export const ProgressCircleItemContext: Context<ProgressCircleItemState | null> =
  createContext<ProgressCircleItemState | null>(null)

export function useProgressCircle(): ProgressCircleState {
  const context = useContext(ProgressCircleContext)
  if (!context)
    throw new Error("ProgressCircle parts must be inside a ProgressCircle")
  return context
}

export function useProgressCircleItem(): ProgressCircleItemState {
  const context = useContext(ProgressCircleItemContext)
  if (!context)
    throw new Error(
      "ProgressCircleItem must be a direct child of ProgressCircleItems"
    )
  return context
}
