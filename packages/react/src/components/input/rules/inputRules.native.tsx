import {
  Children,
  forwardRef,
  isValidElement,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./inputRules.styles.native"
import type { InputRulesProps } from "./inputRules.types"
import { InputRulesContext, InputRulesEndContext } from "./inputRulesContext"

export type InputRulesNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<InputRulesProps>

const styles = StyleSheet.create({
  rootView: {
    alignSelf: "stretch",
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
  },
})

/**
 * InputRules lists the requirements of an input, one `InputRule` each.
 * @param children {ReactNode} `InputRule` children
 * @param validIcon {ReactNode} Icon of every `valid` rule, replacing the check mark; an `InputRule` can set its own
 * @param invalidIcon {ReactNode} Icon of every rule that is not `valid`, replacing the cross; an `InputRule` can set its own
 * @param accessibilityLabel {string} Accessible name of the list, for example "Password requirements"
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputRules: ForwardRefExoticComponent<
  Props & RefAttributes<InputRulesNativeRef>
> = forwardRef<InputRulesNativeRef, Props>(
  (
    { children, validIcon, invalidIcon, accessibilityLabel, id, testId, style },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const icons = useMemo(
      () => ({ validIcon, invalidIcon }),
      [validIcon, invalidIcon]
    )
    const items = useMemo(
      () =>
        Children.toArray(children).map((child, index) => (
          <InputRulesEndContext.Provider
            key={
              isValidElement(child) && child.key !== null ? child.key : index
            }
            value={index % 2 === 1}
          >
            {child}
          </InputRulesEndContext.Provider>
        )),
      [children]
    )
    return (
      <InputRulesContext.Provider value={icons}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          role="list"
          accessibilityLabel={accessibilityLabel}
          style={[
            themedStyles.default[mode].rootView,
            styles.rootView,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {items}
        </View>
      </InputRulesContext.Provider>
    )
  }
)
InputRules.displayName = "InputRules"
