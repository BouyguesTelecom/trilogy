import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ForwardRefExoticComponent,
  type ReactElement,
  type Ref,
  type RefAttributes,
} from "react"
import { type GestureResponderEvent, type PressableProps } from "react-native"

import { useDropdown } from "../dropdownContext"
import type { DropdownTriggerProps } from "./dropdownTrigger.types"

interface TriggerElementProps {
  onPress?: (event: GestureResponderEvent) => void
  ref?: Ref<unknown>
  accessibilityRole?: PressableProps["accessibilityRole"]
  accessibilityState?: PressableProps["accessibilityState"]
}

/** DropdownTrigger toggles its menu.
 * @param children {ReactElement} Single element cloned as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param None. {—}
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param None. {—}
 */
export const DropdownTrigger: ForwardRefExoticComponent<
  DropdownTriggerProps & RefAttributes<unknown>
> = forwardRef<unknown, DropdownTriggerProps>((props, ref) => {
  const state = useDropdown()
  const { children } = props

  if (!isValidElement(children)) {
    throw new Error("DropdownTrigger requires one React element as children")
  }

  const childProps = children.props as TriggerElementProps
  const setRef = (node: unknown) => {
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node

    if (typeof childProps.ref === "function") childProps.ref(node)
    else if (childProps.ref) childProps.ref.current = node
  }

  return cloneElement(children as ReactElement<TriggerElementProps>, {
    ref: setRef,
    accessibilityRole: "button",
    accessibilityState: { expanded: state.open },
    onPress: (event: GestureResponderEvent) => {
      childProps.onPress?.(event)
      ;(
        state.onClick as ((event: GestureResponderEvent) => void) | undefined
      )?.(event)
      state.setOpen(!state.open)
    },
  })
})
DropdownTrigger.displayName = "DropdownTrigger"
