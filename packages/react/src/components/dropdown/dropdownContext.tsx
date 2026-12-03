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

import type { DropdownProps } from "./dropdown.types"

interface DropdownState {
  open: boolean
  menuId: string
  setMenuId: (id: string | undefined) => void
  setOpen: (open: boolean, event?: InteractionEvent) => void
  onClick: DropdownProps["onClick"]
  scrollLock?: boolean
  /** Web: the trigger element, which anchors the menu and gets the focus back. */
  triggerRef: MutableRefObject<HTMLElement | null>
  /** Web: the menu element, rendered in a portal outside the dropdown root. */
  menuRef: MutableRefObject<HTMLElement | null>
}

export const DropdownContext: Context<DropdownState | null> =
  createContext<DropdownState | null>(null)

export function useDropdownState({
  open,
  defaultOpen = false,
  onOpenChange,
  onClick,
  scrollLock,
}: DropdownProps): DropdownState {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen)
  const generatedMenuId = useId()
  const [customMenuId, setMenuId] = useState<string | undefined>()
  const triggerRef = useRef<HTMLElement | null>(null)
  const menuRef = useRef<HTMLElement | null>(null)
  const menuId = customMenuId ?? generatedMenuId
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
      menuId,
      setMenuId,
      onClick,
      scrollLock,
      setOpen,
      triggerRef,
      menuRef,
    }),
    [visible, menuId, onClick, setOpen, scrollLock, triggerRef, menuRef]
  )
}

export function useDropdown(): DropdownState {
  const value = useContext(DropdownContext)
  if (!value) throw new Error("Dropdown parts must be inside a Dropdown")
  return value
}
