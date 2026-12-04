import {
  forwardRef,
  useCallback,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useClickOutside } from "@/hooks/useClickOutside.web"
import { useHashClass } from "@/hooks/useHashClass.web"
import { useScrollLock } from "@/hooks/useScrollLock.web"

import type { DropdownProps } from "./dropdown.types"
import { DropdownContext, useDropdownState } from "./dropdownContext"

/** Dropdown container.
 * @param children {ReactNode} Trigger and menu
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onOpenChange {(open: boolean, event?: InteractionEvent) => void} Visibility change request; the event is `undefined` when a timer, hardware back or a controlled value causes the change
 * @param scrollLock {boolean} Prevents page scrolling while open; defaults to true
 * @param onClick {Function} Trigger activation callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Dropdown: ForwardRefExoticComponent<
  PropsWithChildren<DropdownProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<DropdownProps>>(
  (
    {
      children,
      id,
      testId,
      className,
      style,
      scrollLock,
      open,
      defaultOpen,
      onOpenChange,
      onClick,
    },
    ref
  ) => {
    const state = useDropdownState({
      open,
      defaultOpen,
      onOpenChange,
      onClick,
    })
    const root = useRef<HTMLDivElement>(null)
    const classes = useHashClass(clsx("dropdown", className))
    const handleClickOutside = useCallback(
      (event: PointerEvent) => state.setOpen(false, event),
      [state]
    )
    const setRoot = useCallback(
      (node: HTMLDivElement | null) => {
        root.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    useScrollLock(state.open && scrollLock !== false)
    useClickOutside([root, state.menuRef], state.open, handleClickOutside)

    return (
      <DropdownContext.Provider value={state}>
        <div
          ref={setRoot}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </div>
      </DropdownContext.Provider>
    )
  }
)
Dropdown.displayName = "Dropdown"
