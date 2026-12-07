import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./modalFooter.styles.native"
import type { ModalFooterProps } from "./modalFooter.types"

/** ModalFooter lays out the modal actions.
 * @param children {ReactNode} Footer content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalFooter: ForwardRefExoticComponent<
  PropsWithChildren<ModalFooterProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<ModalFooterProps>>(
  ({ children, id, testId, style }, ref) => {
    const { mode } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[themedStyles.default[mode].view, style as StyleProp<ViewStyle>]}
      >
        {children}
      </View>
    )
  }
)
ModalFooter.displayName = "ModalFooter"
