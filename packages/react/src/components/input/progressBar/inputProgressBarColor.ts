import { TextColor } from "../../text/text.types"

/** Picks the fill color from the share of satisfied requirements: error up to half, warning below the total, success when complete. */
export function getInputProgressBarColor(
  value: number,
  max: number
): TextColor {
  const ratio = max > 0 ? value / max : 0
  if (ratio >= 1) return TextColor.success
  if (ratio > 0.5) return TextColor.warning
  return TextColor.error
}
