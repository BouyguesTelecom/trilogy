import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Modal as RNModal,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useModalNative } from "../modalContext.native"
import { useModalContentStyles } from "./modalContent.styles.native"
import type { ModalContentProps } from "./modalContent.types"

/** ModalContent renders the native dialog above a backdrop.
 * @param children {ReactNode} Header, body and footer
 * @param id {string} Dialog identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalContent: ForwardRefExoticComponent<
  PropsWithChildren<ModalContentProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<ModalContentProps>>(
  ({ children, id, testId, style }, ref) => {
    const state = useModalNative()
    const styles = useModalContentStyles()

    if (!state.open) return null

    return (
      <RNModal
        transparent
        visible
        animationType="fade"
        presentationStyle="overFullScreen"
        statusBarTranslucent
        onRequestClose={() => state.setOpen(false)}
      >
        <View style={styles.overlay.view}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close modal"
            accessible={!state.unClosable}
            disabled={state.unClosable}
            onPress={(event) =>
              state.setOpen(false, event as unknown as InteractionEvent)
            }
            style={styles.backdrop.view}
          />
          <View
            ref={ref}
            nativeID={id || state.contentId}
            testID={testId}
            role="dialog"
            accessibilityViewIsModal
            style={[styles.content.view, style as StyleProp<ViewStyle>]}
          >
            {children}
          </View>
        </View>
      </RNModal>
    )
  }
)
ModalContent.displayName = "ModalContent"
