import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type Context,
} from "react"
import type { ClickEvent } from "@/interfaces/clickEvent/clickEvent"

import type { AccordionItemProps } from "./item/accordionItem.types"

export interface AccordionItemState {
  open: boolean
  disabled: boolean
  headerId: string
  bodyId: string
  defaultBodyId: string
  setBodyId: (id: string) => void
  toggle: (event: ClickEvent) => void
  syncOpen: (open: boolean) => void
}

export const AccordionItemContext: Context<AccordionItemState | null> =
  createContext<AccordionItemState | null>(null)

export function useAccordionItemState({
  open: controlledOpen,
  defaultOpen = false,
  onClick,
  disabled = false,
}: AccordionItemProps): AccordionItemState {
  const [uncontrolledOpen, setOpen] = useState(defaultOpen)
  const id = useId()
  const [bodyId, setBodyId] = useState(`${id}-body`)
  const open = controlledOpen ?? uncontrolledOpen
  const toggle = useCallback(
    (event: ClickEvent) => {
      if (disabled) return
      if (controlledOpen === undefined) setOpen((previous) => !previous)
      onClick?.(event)
    },
    [disabled, controlledOpen, onClick]
  )
  const syncOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setOpen(next)
    },
    [controlledOpen]
  )
  return useMemo(
    () => ({
      open,
      disabled,
      headerId: `${id}-header`,
      bodyId,
      defaultBodyId: `${id}-body`,
      setBodyId,
      toggle,
      syncOpen,
    }),
    [open, disabled, id, bodyId, toggle, syncOpen]
  )
}

export function useAccordionItem(): AccordionItemState {
  const context = useContext(AccordionItemContext)
  if (!context)
    throw new Error("Accordion parts must be inside an AccordionItem")
  return context
}
