import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { BackHandler, View, type StyleProp, type ViewStyle } from "react-native"

import { useDropdownStyles } from "./dropdown.styles.native"
import type { DropdownProps } from "./dropdown.types"
import { DropdownContext, useDropdownState } from "./dropdownContext"
import { DropdownNativeAnchorContext } from "./dropdownNativeAnchorContext.native"

/** Dropdown container.
 * @param children {ReactNode} Trigger and menu
 * @param open {boolean} Controlled visibility
 * @param defaultOpen {boolean} Initial uncontrolled visibility; defaults to false
 * @param onOpenChange {(open: boolean) => void} Visibility change request
 * @param onClick {Function} Trigger activation callback
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {StyleProp<ViewStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Dropdown: ForwardRefExoticComponent<
  PropsWithChildren<DropdownProps> & RefAttributes<ComponentRef<typeof View>>
> = forwardRef<ComponentRef<typeof View>, PropsWithChildren<DropdownProps>>(
  (props, ref) => {
    const { children, id, testId, style } = props
    const state = useDropdownState(props)
    const styles = useDropdownStyles()
    const anchorRef = useRef<ComponentRef<typeof View>>(null)
    useEffect(() => {
      if (!state.open) return
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          state.setOpen(false)
          return true
        }
      )
      return () => subscription.remove()
    }, [state])
    return (
      <DropdownContext.Provider value={state}>
        <DropdownNativeAnchorContext.Provider value={anchorRef}>
          <View
            ref={ref}
            nativeID={id}
            testID={testId}
            style={[styles.root.view, style as StyleProp<ViewStyle>]}
          >
            {children}
          </View>
        </DropdownNativeAnchorContext.Provider>
      </DropdownContext.Provider>
    )
  }
)
Dropdown.displayName = "Dropdown"
