import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type ReactElement,
  type Ref,
  type RefAttributes,
} from "react"

import { useDropdown } from "../dropdownContext"
import type { DropdownTriggerProps } from "./dropdownTrigger.types"

interface TriggerElementProps {
  onClick?: (event: MouseEvent<HTMLElement>) => void
  ref?: Ref<HTMLElement>
  "aria-haspopup"?: "menu"
  "aria-expanded"?: boolean
  "aria-controls"?: string
}

/** DropdownTrigger toggles its menu.
 * @param children {ReactElement} Single element cloned as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param None. {—}
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param None. {—}
 */
export const DropdownTrigger: ForwardRefExoticComponent<
  DropdownTriggerProps & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, DropdownTriggerProps>((props, ref) => {
  const state = useDropdown()
  const { children } = props

  if (!isValidElement(children)) {
    throw new Error("DropdownTrigger requires one React element as children")
  }

  const childProps = children.props as TriggerElementProps
  const setRef = (node: HTMLElement | null) => {
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node

    const childRef = childProps.ref
    if (typeof childRef === "function") childRef(node)
    else if (childRef) childRef.current = node
  }

  return cloneElement(children as ReactElement<TriggerElementProps>, {
    ref: setRef,
    "aria-haspopup": "menu",
    "aria-expanded": state.open,
    "aria-controls": state.menuId,
    onClick: (event: MouseEvent<HTMLElement>) => {
      childProps.onClick?.(event)
      state.onClick?.(event)
      state.setOpen(!state.open)
    },
  })
})
DropdownTrigger.displayName = "DropdownTrigger"
