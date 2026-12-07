import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useProgressCircle } from "../progressCircleContext"
import { themedStyles } from "./progressCircleValue.styles.native"
import type { ProgressCircleValueProps } from "./progressCircleValue.types"

export type ProgressCircleValueNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressCircleValueProps>

const styles = StyleSheet.create({ value: { textAlign: "center" } })

/**
 * ProgressCircleValue shows the current value of a progress circle in its center.
 * @param children {ReactNode} Replaces the current value; defaults to the value of the circle, formatted by `getValueText`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleValue: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleValueNativeRef>
> = forwardRef<ProgressCircleValueNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { text, size } = useProgressCircle()
    const { mode } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles.default[mode].value,
          styles.value,
          themedStyles.default[mode][size],
          style as StyleProp<TextStyle>,
        ]}
      >
        {children ?? text}
      </Text>
    )
  }
)
ProgressCircleValue.displayName = "ProgressCircleValue"
