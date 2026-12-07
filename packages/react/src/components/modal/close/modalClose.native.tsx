import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useModalNative } from "../modalContext.native"
import { useModalCloseStyles } from "./modalClose.styles.native"
import type { ModalCloseProps } from "./modalClose.types"

/** ModalClose requests closing the modal with a default XXL icon.
 * @param children {ReactNode} Optional visible close content
 * @param accessibilityLabel {string} Accessible name; defaults to `Close` for the icon
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalClose: ForwardRefExoticComponent<
  ModalCloseProps & RefAttributes<ComponentRef<typeof Pressable>>
> = forwardRef<ComponentRef<typeof Pressable>, ModalCloseProps>(
  ({ accessibilityLabel, children, id, testId, style }, ref) => {
    const state = useModalNative()
    const styles = useModalCloseStyles()
    const handlePress = (event: GestureResponderEvent) =>
      state.setOpen(false, event as unknown as InteractionEvent)
    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="button"
        accessibilityLabel={
          accessibilityLabel ?? (children ? undefined : "Close")
        }
        onPress={handlePress}
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      >
        {typeof children === "string" ? (
          <Text style={styles.base.text}>{children}</Text>
        ) : (
          children || (
            <Text style={[styles.base.text, styles.icon.text]}>×</Text>
          )
        )}
      </Pressable>
    )
  }
)
ModalClose.displayName = "ModalClose"
