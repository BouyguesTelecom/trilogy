import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useDropdown } from "../dropdownContext"
import { useDropdownMenuStyles } from "./dropdownMenu.styles.native"
import type { DropdownMenuProps } from "./dropdownMenu.types"

/** DropdownMenu displays the available items.
 * @param children {ReactNode} Groups, items and separators
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownMenu: ForwardRefExoticComponent<
  PropsWithChildren<DropdownMenuProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DropdownMenuProps>>(
  ({ children, id, testId, style }, ref) => {
    const state = useDropdown()
    const styles = useDropdownMenuStyles()
    if (!state.open) return null
    return (
      <View
        ref={ref}
        nativeID={id ?? state.menuId}
        testID={testId}
        accessibilityRole="menu"
        style={[styles.base.view, style as StyleProp<ViewStyle>]}
      >
        {children}
      </View>
    )
  }
)
DropdownMenu.displayName = "DropdownMenu"
