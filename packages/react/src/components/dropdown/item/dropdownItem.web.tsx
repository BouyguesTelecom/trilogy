import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useDropdown } from "../dropdownContext"
import type { DropdownItemProps } from "./dropdownItem.types"

/** DropdownItem selects an action and closes the menu.
 * @param children {ReactNode} Item content
 * @param active {boolean} Current selection; defaults to false
 * @param disabled {boolean} Prevents selection; defaults to false
 * @param onSelect {Function} Selection callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownItem: ForwardRefExoticComponent<
  PropsWithChildren<DropdownItemProps> & RefAttributes<HTMLButtonElement>
> = forwardRef<HTMLButtonElement, PropsWithChildren<DropdownItemProps>>(
  (
    {
      children,
      active = false,
      disabled = false,
      onSelect,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const state = useDropdown()
    const classes = useHashClass(
      clsx("dropdown-item", active && "dropdown-item--active", className)
    )
    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        tabIndex={-1}
        aria-current={active ? "true" : undefined}
        disabled={disabled}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        onClick={(event) => {
          if (!disabled) {
            const item = event.currentTarget
            const menu = item.closest('[role="menu"]')
            const trigger =
              menu?.parentElement?.querySelector<HTMLButtonElement>(
                '[aria-haspopup="menu"]'
              )
            onSelect?.()
            const restoreFocus = menu?.contains(document.activeElement)
            state.setOpen(false)
            if (restoreFocus && trigger?.isConnected) trigger.focus()
          }
        }}
      >
        {children}
      </button>
    )
  }
)
DropdownItem.displayName = "DropdownItem"
