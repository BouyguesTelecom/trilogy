import { useEffect } from "react"
import {
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated"

export const ACCORDION_DURATION = 200

/** Animates from 0 (closed) to 1 (open), jumping to the target when reduced motion is on. */
export function useAccordionProgress(open: boolean): SharedValue<number> {
  const reducedMotion = useReducedMotion()
  const progress = useSharedValue(open ? 1 : 0)

  useEffect(() => {
    const target = open ? 1 : 0
    progress.set(
      reducedMotion
        ? target
        : withTiming(target, { duration: ACCORDION_DURATION })
    )
  }, [open, progress, reducedMotion])

  return progress
}
