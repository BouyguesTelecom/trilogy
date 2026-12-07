import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./inputSecurity.styles.native"
import type { InputSecurityProps } from "./inputSecurity.types"
import { InputSecurityContext } from "./inputSecurityContext"
import { getInputSecurityProgress } from "./inputSecurityProgress"

export type InputSecurityNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<InputSecurityProps>

const styles = StyleSheet.create({
  rootView: { alignSelf: "stretch", width: "100%" },
})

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
    const { mode } = useTrilogyContext()
    const progress = useMemo(
      () => getInputSecurityProgress(children),
      [children]
    )
    return (
      <InputSecurityContext.Provider value={progress}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={[
            themedStyles.default[mode].rootView,
            styles.rootView,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {children}
        </View>
      </InputSecurityContext.Provider>
    )
  }
)
InputSecurity.displayName = "InputSecurity"
