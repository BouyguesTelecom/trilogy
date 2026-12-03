import { TextColor } from "../text/text.types"

export interface ProgressBarScale {
  min: number
  max: number
}

export interface ProgressBarSegment {
  /** Share of the scale taken by the segment, between 0 and 1. */
  ratio: number
}

// Colors used when an item has none, by position.
export const PROGRESS_BAR_COLORS: TextColor[] = [
  TextColor.primary,
  TextColor.information,
  TextColor.success,
  TextColor.warning,
  TextColor.accent,
  TextColor.error,
  TextColor.brand,
  TextColor.secondary,
]

// Size of each segment once negative and invalid items are 0 and the total is capped at `max`.
function getAmounts(
  values: number[],
  { min, max }: ProgressBarScale
): number[] {
  let remaining = Math.max(max - min, 0)
  return values.map((value) => {
    const amount = Math.min(
      Math.max(Number.isFinite(value) ? value : 0, 0),
      remaining
    )
    remaining -= amount
    return amount
  })
}

/** Splits the scale between the segments; the total never goes past `max`. */
export function getSegments(
  values: number[],
  scale: ProgressBarScale
): ProgressBarSegment[] {
  const range = scale.max - scale.min
  return getAmounts(values, scale).map((amount) => ({
    ratio: range > 0 ? amount / range : 0,
  }))
}

/** Current value on the scale: `min` plus the size of every segment. */
export function getTotal(values: number[], scale: ProgressBarScale): number {
  return getAmounts(values, scale).reduce(
    (sum, amount) => sum + amount,
    scale.min
  )
}

/** Position of a value on the scale, between 0 and 1. */
export function getRatio(
  value: number,
  { min, max }: ProgressBarScale
): number {
  const range = max - min
  if (!(range > 0)) return 0
  return Math.min(Math.max((value - min) / range, 0), 1)
}

export function getSegmentColor(
  color: TextColor | `${TextColor}` | undefined,
  index: number
): TextColor | `${TextColor}` {
  return color ?? PROGRESS_BAR_COLORS[index % PROGRESS_BAR_COLORS.length]
}
