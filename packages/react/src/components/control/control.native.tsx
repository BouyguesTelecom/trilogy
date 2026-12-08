import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./control.styles.native"
import type { ControlProps } from "./control.types"

export type ControlNativeRef = ComponentRef<typeof View>

/** Control frames a form field and its optional add-ons.
 * @param children {ReactNode} Control content
 * @param status {ControlStatus | `${ControlStatus}`} Validation status
 * @param disabled {boolean} Disabled border state
 * @param focused {boolean} Focused state
 * @param counter {boolean} Counter layout state
 * @param accessibilityLabel {string} Accessible label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param focused {boolean} Shows the focused border
 * @param counter {boolean} Applies counter layout spacing
 */
export const Control: ForwardRefExoticComponent<
  PropsWithChildren<ControlProps> & RefAttributes<ControlNativeRef>
> = forwardRef<ControlNativeRef, PropsWithChildren<ControlProps>>(
  (
    {
      children,
      status,
      disabled,
      focused,
      counter,
      id,
      testId,
      accessibilityLabel,
      style,
    },
    ref
  ) => {
    const { mode, theme } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles[theme][mode].controlBase,
          styles.controlBase,
          focused && themedStyles[theme][mode].controlFocused,
          focused && styles.controlFocused,
          status === "success" && themedStyles[theme][mode].controlSuccess,
          status === "warning" && themedStyles[theme][mode].controlWarning,
          status === "error" && themedStyles[theme][mode].controlError,
          focused &&
            status === "success" &&
            themedStyles[theme][mode].controlFocusedSuccess,
          focused &&
            status === "warning" &&
            themedStyles[theme][mode].controlFocusedWarning,
          focused &&
            status === "error" &&
            themedStyles[theme][mode].controlFocusedError,
          disabled && themedStyles[theme][mode].controlDisabled,
          counter && styles.controlCounter,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    )
  }
)

Control.displayName = "Control"
