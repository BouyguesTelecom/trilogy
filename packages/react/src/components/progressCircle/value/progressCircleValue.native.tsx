import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useProgressCircle } from "../progressCircleContext"
import { useProgressCircleValueStyles } from "./progressCircleValue.styles.native"
import type { ProgressCircleValueProps } from "./progressCircleValue.types"

export type ProgressCircleValueNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressCircleValueProps>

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
    const styles = useProgressCircleValueStyles()
    const textStyle = useMemo(
      () => [
        styles.value.text,
        styles.sizes[size as keyof typeof styles.sizes],
        style as StyleProp<TextStyle>,
      ],
      [styles, size, style]
    )
    return (
      <Text ref={ref} nativeID={id} testID={testId} style={textStyle}>
        {children ?? text}
      </Text>
    )
  }
)
ProgressCircleValue.displayName = "ProgressCircleValue"
