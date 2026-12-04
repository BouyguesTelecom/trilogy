import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useInputSecurityStyles } from "./inputSecurity.styles.native"
import type { InputSecurityProps } from "./inputSecurity.types"
import { InputSecurityContext } from "./inputSecurityContext"
import { getInputSecurityProgress } from "./inputSecurityProgress"

export type InputSecurityNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<InputSecurityProps>

/**
 * InputSecurity wraps the requirements of an input. The `InputProgressBar` inside it follows the `valid` rules of the `InputRules` inside it, with no value to compute.
 * @param children {ReactNode} An `InputProgressBar` and an `InputRules`, placed directly inside
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputSecurity: ForwardRefExoticComponent<
  Props & RefAttributes<InputSecurityNativeRef>
> = forwardRef<InputSecurityNativeRef, Props>(
  ({ children, id, testId, style }, ref) => {
    const styles = useInputSecurityStyles()
    const progress = useMemo(
      () => getInputSecurityProgress(children),
      [children]
    )
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<ViewStyle>],
      [styles, style]
    )
    return (
      <InputSecurityContext.Provider value={progress}>
        <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
          {children}
        </View>
      </InputSecurityContext.Provider>
    )
  }
)
InputSecurity.displayName = "InputSecurity"
