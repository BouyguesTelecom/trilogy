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

import { useModalNative } from "../modalContext.native"
import type { ModalTriggerProps } from "./modalTrigger.types"

export const ModalTrigger: ForwardRefExoticComponent<
  ModalTriggerProps & RefAttributes<unknown>
> = forwardRef<unknown, ModalTriggerProps>(({ children }, ref) => {
  const state = useModalNative()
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
    throw new Error("ModalTrigger requires text or one element")
  return cloneElement(children as ReactElement<any>, {
    ref,
    onPress: handlePress,
    accessibilityRole: "button",
    accessibilityState: { expanded: state.open },
  })
})
ModalTrigger.displayName = "ModalTrigger"
