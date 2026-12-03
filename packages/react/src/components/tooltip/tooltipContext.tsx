import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type Context,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import { TooltipPlacement, type TooltipProps } from "./tooltip.types"

interface TooltipState {
  open: boolean
  contentId: string
  placement: NonNullable<TooltipProps["placement"]>
  delay: TooltipProps["delay"]
  setContentId: (id: string | undefined) => void
  setOpen: (open: boolean, event?: InteractionEvent) => void
}

export const TooltipContext: Context<TooltipState | null> =
  createContext<TooltipState | null>(null)

export function useTooltipState({
  open,
  defaultOpen = false,
  onOpenChange,
  placement = TooltipPlacement.bottom,
  delay,
  timeout,
}: TooltipProps): TooltipState {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen)
  const generatedId = useId()
  const [customId, setContentId] = useState<string | undefined>()
  const contentId = customId ?? generatedId
  const visible = open ?? uncontrolled
  const setOpen = useCallback(
    (next: boolean, event?: InteractionEvent) => {
      if (open === undefined) setUncontrolled(next)
      if (next !== visible) onOpenChange?.(next, event)
    },
    [open, onOpenChange, visible]
  )
  // La ref garde le minuteur stable quand onOpenChange change à chaque rendu.
  const latestSetOpen = useRef(setOpen)
  useEffect(() => {
    latestSetOpen.current = setOpen
  })
  useEffect(() => {
    if (!visible || !timeout) return
    const timer = setTimeout(() => latestSetOpen.current(false), timeout)
    return () => clearTimeout(timer)
  }, [visible, timeout])
  return useMemo(
    () => ({
      open: visible,
      contentId,
      placement,
      delay,
      setContentId,
      setOpen,
    }),
    [visible, contentId, placement, delay, setOpen]
  )
}

export function useTooltip(): TooltipState {
  const value = useContext(TooltipContext)
  if (!value) throw new Error("Tooltip parts must be inside a Tooltip")
  return value
}
