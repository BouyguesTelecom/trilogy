import {
  forwardRef,
  useEffect,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { DropdownProps } from "./dropdown.types"
import { DropdownContext, useDropdownState } from "./dropdownContext"

let scrollLockCount = 0
let previousBodyOverflow = ""

/** Dropdown container.
 * @param children {ReactNode} Trigger and menu
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onOpenChange {(open: boolean) => void} Visibility change request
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
    useEffect(() => {
      if (!state.open || scrollLock === false) return
      if (scrollLockCount === 0) {
        previousBodyOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
      }
      scrollLockCount += 1
      return () => {
        scrollLockCount -= 1
        if (scrollLockCount === 0) {
          document.body.style.overflow = previousBodyOverflow
          previousBodyOverflow = ""
        }
      }
    }, [scrollLock, state.open])
    useEffect(() => {
      if (!state.open) return
      const outside = (event: PointerEvent) => {
        if (!root.current?.contains(event.target as Node)) state.setOpen(false)
      }
      document.addEventListener("pointerdown", outside)
      return () => document.removeEventListener("pointerdown", outside)
    }, [state])
    return (
      <DropdownContext.Provider value={state}>
        <div
          ref={(node) => {
            root.current = node
            if (typeof ref === "function") ref(node)
            else if (ref) ref.current = node
          }}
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
