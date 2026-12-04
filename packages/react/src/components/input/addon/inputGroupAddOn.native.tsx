import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useInputGroupAddOnStyles } from "./inputGroupAddOn.styles.native"
import type { InputGroupAddOnProps } from "./inputGroupAddOn.types"

export type InputGroupAddOnNativeRef = ComponentRef<typeof View>
/**
 * InputGroupAddOn holds prefix or suffix content; interactive children must have their own accessible name.
 * @param children {ReactNode} Prefix or suffix content
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputGroupAddOn: ForwardRefExoticComponent<
  PropsWithChildren<InputGroupAddOnProps> &
    RefAttributes<InputGroupAddOnNativeRef>
> = forwardRef<
  InputGroupAddOnNativeRef,
  PropsWithChildren<InputGroupAddOnProps>
>(({ children, id, testId, style }, ref) => {
  const styles = useInputGroupAddOnStyles()
  return (
    <View
      ref={ref}
      nativeID={id}
      testID={testId}
      style={[styles.root.view, style as StyleProp<ViewStyle>]}
    >
      {children}
    </View>
  )
})
InputGroupAddOn.displayName = "InputGroupAddOn"
