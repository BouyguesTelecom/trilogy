import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
  type Context,
  type MutableRefObject,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"

import type { PopoverProps } from "./popover.types"

interface PopoverState {
  open: boolean
  contentId: string
  placement: PopoverProps["placement"]
  onClick: PopoverProps["onClick"]
  setContentId: (id: string | undefined) => void
  setOpen: (open: boolean, event?: InteractionEvent) => void
  /** Web: the content element, rendered in a portal outside the popover root. */
  contentRef: MutableRefObject<HTMLElement | null>
}

export const PopoverContext: Context<PopoverState | null> =
  createContext<PopoverState | null>(null)

export function usePopoverState({
  open,
  defaultOpen = false,
  onOpenChange,
  placement,
  onClick,
}: PopoverProps): PopoverState {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen)
  const generatedId = useId()
  const [customId, setContentId] = useState<string | undefined>()
  const contentRef = useRef<HTMLElement | null>(null)
  const contentId = customId ?? generatedId
  const visible = open ?? uncontrolled
  const setOpen = useCallback(
    (next: boolean, event?: InteractionEvent) => {
      if (open === undefined) setUncontrolled(next)
      if (next !== visible) onOpenChange?.(next, event)
    },
    [open, onOpenChange, visible]
  )
  return useMemo(
    () => ({
      open: visible,
      contentId,
      placement,
      onClick,
      setContentId,
      setOpen,
      contentRef,
    }),
    [visible, contentId, placement, onClick, setOpen, contentRef]
  )
}

export function usePopover(): PopoverState {
  const value = useContext(PopoverContext)
  if (!value) throw new Error("Popover parts must be inside a Popover")
  return value
}
