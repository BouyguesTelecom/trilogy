import {
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type ReactElement,
  type Ref,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type PressableProps,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { usePopover } from "../popoverContext"
import { usePopoverNativeAnchor } from "../popoverNativeAnchorContext.native"
import { themedStyles } from "./popoverTrigger.styles.native"
import type { PopoverTriggerProps } from "./popoverTrigger.types"

interface TriggerElementProps {
  onPress?: (event: GestureResponderEvent) => void
  onClick?: (event: GestureResponderEvent) => void
  ref?: Ref<unknown>
  accessibilityRole?: PressableProps["accessibilityRole"]
  accessibilityState?: PressableProps["accessibilityState"]
}

const styles = StyleSheet.create({
  view: { alignSelf: "flex-start" },
})

/** PopoverTrigger toggles its popover content and exposes its child as the native anchor.
 * @param children {ReactNode} Text rendered in a pressable, or a single element used as the trigger
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const PopoverTrigger: ForwardRefExoticComponent<
  PopoverTriggerProps & RefAttributes<unknown>
> = forwardRef<unknown, PopoverTriggerProps>(({ children }, ref) => {
  const { open, onClick, setOpen } = usePopover()
  const { triggerRef } = usePopoverNativeAnchor()
  const { mode } = useTrilogyContext()
  const isText = typeof children === "string" || typeof children === "number"
  const validChild = isValidElement(children)
  const childProps = (validChild ? children.props : {}) as TriggerElementProps
  const isTrilogyButton =
    validChild &&
    (children.type as { displayName?: string }).displayName === "Button"
  const {
    ref: childRef,
    onPress: childOnPress,
    onClick: childOnClick,
    accessibilityState: childAccessibilityState,
  } = childProps

  const setRef = useCallback(
    (node: unknown) => {
      triggerRef.current = node as ComponentRef<typeof View> | null
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node

      if (typeof childRef === "function") childRef(node)
      else if (childRef) childRef.current = node
    },
    [childRef, ref, triggerRef]
  )

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      childOnPress?.(event)
      childOnClick?.(event)
      onClick?.(event as unknown as Parameters<NonNullable<typeof onClick>>[0])
      setOpen(!open, event as unknown as InteractionEvent)
    },
    [childOnPress, childOnClick, onClick, open, setOpen]
  )

  const accessibilityState = useMemo(
    () => ({ ...childAccessibilityState, expanded: open }),
    [childAccessibilityState, open]
  )

  if (isText)
    return (
      <Pressable
        ref={setRef}
        accessibilityRole="button"
        accessibilityState={accessibilityState}
        onPress={handlePress}
        style={styles.view}
      >
        <Text style={themedStyles.default[mode].text}>{children}</Text>
      </Pressable>
    )

  if (!validChild)
    throw new Error(
      "PopoverTrigger requires text or one React element as children"
    )

  return cloneElement(
    children as ReactElement<TriggerElementProps>,
    {
      ref: setRef,
      accessibilityRole: "button",
      accessibilityState,
      ...(isTrilogyButton
        ? { onClick: handlePress }
        : { onPress: handlePress }),
    } as Partial<TriggerElementProps>
  )
})
PopoverTrigger.displayName = "PopoverTrigger"
