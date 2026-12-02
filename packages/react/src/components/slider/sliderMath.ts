export interface SliderScale {
  min: number
  max: number
  step: number
  minStepsBetweenThumbs: number
}

// Functions below marked "worklet" also run on the UI thread during a Native drag.
const decimals = (value: number): number => {
  "worklet"
  return (String(value).split(".")[1] ?? "").length
}

export const clamp = (value: number, min: number, max: number): number => {
  "worklet"
  return Math.min(Math.max(value, min), max)
}

/** Rounds a value to the closest step from `min`, within `min..max`. */
export const snapToStep = (
  value: number,
  { min, max, step }: SliderScale
): number => {
  "worklet"
  const increment = step > 0 ? step : 1
  const snapped = Math.round((value - min) / increment) * increment + min
  const precision = Math.max(decimals(increment), decimals(min))
  return clamp(Number(snapped.toFixed(precision)), min, max)
}

export const valueToRatio = (
  value: number,
  { min, max }: SliderScale
): number => {
  "worklet"
  return max === min ? 0 : clamp((value - min) / (max - min), 0, 1)
}

export const ratioToValue = (ratio: number, scale: SliderScale): number => {
  "worklet"
  return snapToStep(
    scale.min + clamp(ratio, 0, 1) * (scale.max - scale.min),
    scale
  )
}

/** Range a thumb can move in: bounded by its neighbours and the scale. */
export const getThumbBounds = (
  values: number[],
  index: number,
  scale: SliderScale
): { lower: number; upper: number } => {
  "worklet"
  const gap = scale.minStepsBetweenThumbs * (scale.step > 0 ? scale.step : 1)
  return {
    lower: index > 0 ? values[index - 1] + gap : scale.min,
    upper: index < values.length - 1 ? values[index + 1] - gap : scale.max,
  }
}

/** Snaps, sorts and spaces the values; an empty list becomes a single thumb at `min`. */
export const normalizeValues = (
  values: number[] | undefined,
  scale: SliderScale
): number[] => {
  const sorted = (values?.length ? values : [scale.min])
    .map((value) => snapToStep(value, scale))
    .sort((a, b) => a - b)
  const gap = scale.minStepsBetweenThumbs * (scale.step > 0 ? scale.step : 1)
  for (let index = 1; index < sorted.length; index++) {
    sorted[index] = Math.max(sorted[index], sorted[index - 1] + gap)
  }
  return sorted.map((value) => Math.min(value, scale.max))
}

/** Moves one thumb without crossing its neighbours; returns the same array when nothing changes. */
export const moveThumb = (
  values: number[],
  index: number,
  next: number,
  scale: SliderScale
): number[] => {
  "worklet"
  const { lower, upper } = getThumbBounds(values, index, scale)
  if (lower > upper) return values
  const value = clamp(snapToStep(next, scale), lower, upper)
  if (value === values[index]) return values
  return values.map((current, i) => (i === index ? value : current))
}

/** Index of the thumb closest to a value; when stacked, the one that can move toward it. */
export const getClosestThumb = (values: number[], target: number): number => {
  "worklet"
  let best = 0
  for (let index = 1; index < values.length; index++) {
    const distance = Math.abs(values[index] - target)
    const bestDistance = Math.abs(values[best] - target)
    if (
      distance < bestDistance ||
      (distance === bestDistance && target > values[index])
    ) {
      best = index
    }
  }
  return best
}

/** Value a key moves a thumb to, or `null` when the key has no meaning for a slider. */
export const getKeyTarget = (
  key: string,
  current: number,
  { lower, upper }: { lower: number; upper: number },
  scale: SliderScale
): number | null => {
  const step = scale.step > 0 ? scale.step : 1
  const page = Math.max(step, snapToStep((scale.max - scale.min) / 10, scale))
  switch (key) {
    case "ArrowRight":
    case "ArrowUp":
      return current + step
    case "ArrowLeft":
    case "ArrowDown":
      return current - step
    case "PageUp":
      return current + page
    case "PageDown":
      return current - page
    case "Home":
      return lower
    case "End":
      return upper
    default:
      return null
  }
}
