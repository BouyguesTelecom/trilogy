import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"
import { OverlayPortal } from "@/utils/overlayPortal.web"

import { useAnchoredPosition } from "@/hooks/useAnchoredPosition.web"
import { useHashClass } from "@/hooks/useHashClass.web"

import { useDropdown } from "../dropdownContext"
import type { DropdownMenuProps } from "./dropdownMenu.types"

/** DropdownMenu displays the available items.
 * @param children {ReactNode} Groups, items and separators
 * @param id {string} Menu identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownMenu: ForwardRefExoticComponent<
  PropsWithChildren<DropdownMenuProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DropdownMenuProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const state = useDropdown()
    const { setMenuId, open, triggerRef, menuRef } = state
    const node = useRef<HTMLDivElement>(null)
    const classes = useHashClass(clsx("dropdown-menu", className))
    const position = useAnchoredPosition(triggerRef, node, open, { offset: 4 })
    useEffect(() => {
      setMenuId(id)
      return () => setMenuId(undefined)
    }, [id, setMenuId])
    useEffect(() => {
      if (open)
        node.current
          ?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
          ?.focus()
    }, [open])
    const setNode = useCallback(
      (el: HTMLDivElement | null) => {
        node.current = el
        menuRef.current = el
        if (typeof ref === "function") ref(el)
        else if (ref) ref.current = el
      },
      [menuRef, ref]
    )
    if (!state.open) return null
    return (
      <OverlayPortal anchor={triggerRef}>
        <div
          ref={setNode}
          id={id ?? state.menuId}
          data-testid={testId}
          className={classes}
          style={{ ...position.style, ...(style as CSSProperties) }}
          role="menu"
          data-placement={position.placement ?? undefined}
          onKeyDown={(event) => {
            if (event.key === "Escape" || event.key === "Tab") {
              event.preventDefault()
              state.setOpen(false, event)
              triggerRef.current?.focus()
              return
            }
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key))
              return
            const items = Array.from(
              node.current?.querySelectorAll<HTMLButtonElement>(
                '[role="menuitem"]:not(:disabled)'
              ) ?? []
            )
            if (!items.length) return
            event.preventDefault()
            const current = items.indexOf(
              document.activeElement as HTMLButtonElement
            )
            const next =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? items.length - 1
                  : (current +
                      (event.key === "ArrowDown" ? 1 : -1) +
                      items.length) %
                    items.length
            items[next]?.focus()
          }}
        >
          {children}
        </div>
      </OverlayPortal>
    )
  }
)
DropdownMenu.displayName = "DropdownMenu"
