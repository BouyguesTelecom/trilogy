import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ForwardRefExoticComponent,
  type ReactElement,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { Pressable, Text, type GestureResponderEvent } from "react-native"

import { useDrawerNative } from "../drawerContext.native"
import type { DrawerTriggerProps } from "./drawerTrigger.types"

export const DrawerTrigger: ForwardRefExoticComponent<
  DrawerTriggerProps & RefAttributes<unknown>
> = forwardRef<unknown, DrawerTriggerProps>(({ children }, ref) => {
  const state = useDrawerNative()
  const handlePress = (event: GestureResponderEvent) =>
    state.setOpen(!state.open, event as unknown as InteractionEvent)
  if (typeof children === "string")
    return (
      <Pressable
        ref={ref as any}
        accessibilityRole="button"
        accessibilityState={{ expanded: state.open }}
        onPress={handlePress}
      >
        <Text>{children}</Text>
      </Pressable>
    )
  if (!isValidElement(children))
    throw new Error("DrawerTrigger requires text or one element")
  return cloneElement(children as ReactElement<any>, {
    ref,
    onPress: handlePress,
    accessibilityRole: "button",
    accessibilityState: { expanded: state.open },
  })
})
DrawerTrigger.displayName = "DrawerTrigger"
