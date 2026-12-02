import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type Context,
} from "react"

import type { PopoverProps } from "./popover.types"

interface PopoverState {
  open: boolean
  contentId: string
  setContentId: (id: string | undefined) => void
  setOpen: (open: boolean) => void
}

export const PopoverContext: Context<PopoverState | null> =
  createContext<PopoverState | null>(null)

export function usePopoverState({
  open,
  defaultOpen = false,
  onOpenChange,
}: PopoverProps): PopoverState {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen)
  const generatedId = useId()
  const [customId, setContentId] = useState<string | undefined>()
  const contentId = customId ?? generatedId
  const visible = open ?? uncontrolled
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setUncontrolled(next)
      if (next !== visible) onOpenChange?.(next)
    },
    [open, onOpenChange, visible]
  )
  return useMemo(
    () => ({ open: visible, contentId, setContentId, setOpen }),
    [visible, contentId, setOpen]
  )
}

export function usePopover(): PopoverState {
  const value = useContext(PopoverContext)
  if (!value) throw new Error("Popover parts must be inside a Popover")
  return value
}
