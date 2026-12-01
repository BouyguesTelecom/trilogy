import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type Context,
} from "react"

import type { DropdownProps } from "./dropdown.types"

interface DropdownState {
  open: boolean
  menuId: string
  setMenuId: (id: string | undefined) => void
  setOpen: (open: boolean) => void
  onClick: DropdownProps["onClick"]
  scrollLock?: boolean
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
  const menuId = customMenuId ?? generatedMenuId
  const visible = open ?? uncontrolled
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setUncontrolled(next)
      if (next !== visible) onOpenChange?.(next)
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
    }),
    [visible, menuId, onClick, setOpen, scrollLock]
  )
}

export function useDropdown(): DropdownState {
  const value = useContext(DropdownContext)
  if (!value) throw new Error("Dropdown parts must be inside a Dropdown")
  return value
}
