import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useDropdownSeparatorStyles } from "./dropdownSeparator.styles.native"
import type { DropdownSeparatorProps } from "./dropdownSeparator.types"

/** DropdownSeparator separates groups of menu items.
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownSeparator: ForwardRefExoticComponent<
  DropdownSeparatorProps & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, DropdownSeparatorProps>(
  ({ id, testId, style }, ref) => {
    const styles = useDropdownSeparatorStyles()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="none"
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      />
    )
  }
)
DropdownSeparator.displayName = "DropdownSeparator"
