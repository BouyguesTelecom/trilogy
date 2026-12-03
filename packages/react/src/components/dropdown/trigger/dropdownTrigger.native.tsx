import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type ReactElement,
  type Ref,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  View,
  type GestureResponderEvent,
  type PressableProps,
} from "react-native"

import { useDropdown } from "../dropdownContext"
import { useDropdownNativeAnchor } from "../dropdownNativeAnchorContext.native"
import type { DropdownTriggerProps } from "./dropdownTrigger.types"

interface TriggerElementProps {
  onPress?: (event: GestureResponderEvent) => void
  onClick?: (event: GestureResponderEvent) => void
  ref?: Ref<unknown>
  accessibilityRole?: PressableProps["accessibilityRole"]
  accessibilityState?: PressableProps["accessibilityState"]
}

/** DropdownTrigger clones its child and exposes it as the native menu anchor.
 * @param children {ReactElement} Single element rendered as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param None.
 */
export const DropdownTrigger: ForwardRefExoticComponent<
  DropdownTriggerProps & RefAttributes<unknown>
> = forwardRef<unknown, DropdownTriggerProps>(({ children }, ref) => {
  const state = useDropdown()
  const anchorRef = useDropdownNativeAnchor()
  const validChild = isValidElement(children)
  const childProps = (validChild ? children.props : {}) as TriggerElementProps
  const childType = validChild
    ? (children.type as { displayName?: string })
    : undefined
  const isTrilogyButton = childType?.displayName === "Button"

  if (!validChild)
    throw new Error("DropdownTrigger requires one React element as children")

  const { open, setOpen, onClick } = state
  const { triggerRef } = anchorRef
  const childRef = childProps.ref
  const childOnPress = childProps.onPress
  const childOnClick = childProps.onClick

  const setRef = useCallback(
    (node: unknown) => {
      const nativeAnchor = node as ComponentRef<typeof View> | null
      triggerRef.current = nativeAnchor
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node

      if (typeof childRef === "function") childRef(node)
      else if (childRef) childRef.current = node
    },
    [childRef, ref, triggerRef]
  )

  const handleTriggerPress = useCallback(
    (event: GestureResponderEvent) => {
      childOnPress?.(event)
      childOnClick?.(event)
      if (typeof onClick === "function") {
        const nativeOnClick = onClick as unknown as (
          event: GestureResponderEvent
        ) => void
        nativeOnClick(event)
      }
      setOpen(!open, event as unknown as InteractionEvent)
    },
    [childOnPress, childOnClick, onClick, open, setOpen]
  )

  return cloneElement(children as ReactElement<TriggerElementProps>, {
    ref: setRef,
    accessibilityRole: "button",
    accessibilityState: {
      ...childProps.accessibilityState,
      expanded: open,
    },
    ...(isTrilogyButton
      ? { onClick: handleTriggerPress }
      : { onPress: handleTriggerPress }),
  })
})
DropdownTrigger.displayName = "DropdownTrigger"
