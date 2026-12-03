import { ProgressCircleSize } from "./progressCircle.types"

// Diameter and ring thickness in pixels; the text sizes follow in the styles.
const SIZES: Record<ProgressCircleSize, { diameter: number; stroke: number }> =
  {
    [ProgressCircleSize.small]: { diameter: 80, stroke: 4 },
    [ProgressCircleSize.default]: { diameter: 120, stroke: 8 },
    [ProgressCircleSize.large]: { diameter: 160, stroke: 8 },
  }

export interface ProgressCircleGeometry {
  diameter: number
  stroke: number
  radius: number
  circumference: number
}

export function getGeometry(
  size: ProgressCircleSize | `${ProgressCircleSize}`
): ProgressCircleGeometry {
  const { diameter, stroke } =
    SIZES[size as ProgressCircleSize] ?? SIZES[ProgressCircleSize.default]
  const radius = (diameter - stroke) / 2
  return { diameter, stroke, radius, circumference: 2 * Math.PI * radius }
}
