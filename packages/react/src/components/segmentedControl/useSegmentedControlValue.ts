import { useCallback, useState } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { SegmentedControlProps } from "./segmentedControl.types"

/** Shared controlled/uncontrolled selection of the Web and Native controls. */
export function useSegmentedControlValue({
  value,
  defaultValue,
  onChange,
}: Pick<SegmentedControlProps, "value" | "defaultValue" | "onChange">): {
  value: string | undefined
  select: (next: string, event: InteractionEvent) => void
} {
  const [inner, setInner] = useState(defaultValue)
  const current = value !== undefined ? value : inner
  const select = useCallback(
    (next: string, event: InteractionEvent) => {
      if (next === current) return
      if (value === undefined) setInner(next)
      onChange?.(next, event)
    },
    [current, value, onChange]
  )
  return { value: current, select }
}
