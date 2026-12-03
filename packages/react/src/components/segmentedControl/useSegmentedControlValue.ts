import { useCallback, useState } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { SegmentedControlProps } from "./segmentedControl.types"

/** Shared controlled/uncontrolled selection of the Web and Native controls. */
export function useSegmentedControlValue({
  value,
  defaultValue,
  onValueChange,
}: Pick<SegmentedControlProps, "value" | "defaultValue" | "onValueChange">): {
  value: string | undefined
  select: (next: string, event: InteractionEvent) => void
} {
  const [inner, setInner] = useState(defaultValue)
  const current = value !== undefined ? value : inner
  const select = useCallback(
    (next: string, event: InteractionEvent) => {
      if (next === current) return
      if (value === undefined) setInner(next)
      onValueChange?.(next, event)
    },
    [current, value, onValueChange]
  )
  return { value: current, select }
}
