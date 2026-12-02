import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import type { SliderProps } from "./slider.types"
import { moveThumb, normalizeValues, type SliderScale } from "./sliderMath"

type UseSliderOptions = Pick<
  SliderProps,
  "value" | "defaultValue" | "onValueChange" | "onValueCommit"
> &
  SliderScale

interface SliderState {
  values: number[]
  /** Moves a thumb to a value, reporting the change. */
  setThumb: (index: number, next: number) => void
  /** Reports the final values. */
  commit: () => void
}

/** Shared controlled/uncontrolled values of Web and Native sliders. */
export function useSlider({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min,
  max,
  step,
  minStepsBetweenThumbs,
}: UseSliderOptions): SliderState {
  const scale = useMemo(
    () => ({ min, max, step, minStepsBetweenThumbs }),
    [min, max, step, minStepsBetweenThumbs]
  )
  const [inner, setInner] = useState(() => normalizeValues(defaultValue, scale))
  const controlled = value !== undefined
  const values = useMemo(
    () => (controlled ? normalizeValues(value, scale) : inner),
    [controlled, value, inner, scale]
  )
  const latest = useRef(values)
  useEffect(() => {
    latest.current = values
  }, [values])

  const setThumb = useCallback(
    (index: number, next: number) => {
      const moved = moveThumb(latest.current, index, next, scale)
      if (moved === latest.current) return
      latest.current = moved
      if (!controlled) setInner(moved)
      onValueChange?.(moved)
    },
    [controlled, onValueChange, scale]
  )
  const commit = useCallback(
    () => onValueCommit?.(latest.current),
    [onValueCommit]
  )
  return { values, setThumb, commit }
}
