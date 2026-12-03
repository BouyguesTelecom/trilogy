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
import { useProgressCircleLabelStyles } from "./progressCircleLabel.styles.native"
import type { ProgressCircleLabelProps } from "./progressCircleLabel.types"

export type ProgressCircleLabelNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressCircleLabelProps>

/**
 * ProgressCircleLabel shows a secondary text under the value in the center of a progress circle.
 * @param children {ReactNode} Label content, for example the maximum with its unit
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleLabel: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleLabelNativeRef>
> = forwardRef<ProgressCircleLabelNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { size } = useProgressCircle()
    const styles = useProgressCircleLabelStyles()
    const textStyle = useMemo(
      () => [
        styles.label.text,
        styles.sizes[size as keyof typeof styles.sizes],
        style as StyleProp<TextStyle>,
      ],
      [styles, size, style]
    )
    return (
      <Text ref={ref} nativeID={id} testID={testId} style={textStyle}>
        {children}
      </Text>
    )
  }
)
ProgressCircleLabel.displayName = "ProgressCircleLabel"
