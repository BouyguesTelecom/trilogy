import { useCallback, useState } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { TabsProps, TabValue } from "./tabs.types"

/** Shared controlled/uncontrolled selection of the Web and Native tabs. */
export function useTabsValue({
  value,
  defaultValue = 0,
  onValueChange,
}: Pick<TabsProps, "value" | "defaultValue" | "onValueChange">): {
  value: TabValue
  select: (next: TabValue, event: InteractionEvent) => void
} {
  const [inner, setInner] = useState<TabValue>(defaultValue)
  const current = value !== undefined ? value : inner
  const select = useCallback(
    (next: TabValue, event: InteractionEvent) => {
      if (next === current) return
      if (value === undefined) setInner(next)
      onValueChange?.(next, event)
    },
    [current, value, onValueChange]
  )
  return { value: current, select }
}
