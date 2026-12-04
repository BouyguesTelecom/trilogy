import { useCallback, useState } from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { SwitchProps } from "./switch.types"

/** The value of a switch, controlled by `checked` or kept by itself from `defaultChecked`. */
export function useSwitchState({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
}: SwitchProps): {
  checked: boolean
  setChecked: (next: boolean, event: InteractionEvent) => void
} {
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked)
  const checked = controlledChecked ?? uncontrolledChecked
  const setChecked = useCallback(
    (next: boolean, event: InteractionEvent) => {
      if (disabled) return
      if (controlledChecked === undefined) setUncontrolledChecked(next)
      onCheckedChange?.(next, event)
    },
    [disabled, controlledChecked, onCheckedChange]
  )
  return { checked, setChecked }
}
