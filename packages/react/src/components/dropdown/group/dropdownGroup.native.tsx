import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useDropdownGroupStyles } from "./dropdownGroup.styles.native"
import type { DropdownGroupProps } from "./dropdownGroup.types"

/** DropdownGroup groups menu items.
 * @param children {ReactNode} Menu items
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownGroup: ForwardRefExoticComponent<
  PropsWithChildren<DropdownGroupProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<
  ComponentRef<typeof View>,
  PropsWithChildren<DropdownGroupProps>
>(({ children, id, testId, style }, ref) => {
  const styles = useDropdownGroupStyles()
  return (
    <View
      ref={ref}
      nativeID={id}
      testID={testId}
      style={[styles.base.view, style as StyleProp<ViewStyle>]}
    >
      {children}
    </View>
  )
})
DropdownGroup.displayName = "DropdownGroup"
