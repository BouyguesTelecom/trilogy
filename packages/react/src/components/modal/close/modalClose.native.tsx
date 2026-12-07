import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useModalNative } from "../modalContext.native"
import { themedStyles } from "./modalClose.styles.native"
import type { ModalCloseProps } from "./modalClose.types"

const styles = StyleSheet.create({
  view: { alignItems: "flex-end", justifyContent: "center", flexShrink: 0 },
})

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
    const { mode } = useTrilogyContext()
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
        style={[
          themedStyles.default[mode].view,
          styles.view,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {typeof children === "string" ? (
          <Text style={themedStyles.default[mode].text}>{children}</Text>
        ) : (
          children || (
            <Text
              style={[
                themedStyles.default[mode].text,
                themedStyles.default[mode].icon,
              ]}
            >
              ×
            </Text>
          )
        )}
      </Pressable>
    )
  }
)
ModalClose.displayName = "ModalClose"
