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
import { themedStyles } from "./progressCircleLabel.styles.native"
import type { ProgressCircleLabelProps } from "./progressCircleLabel.types"

export type ProgressCircleLabelNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressCircleLabelProps>

const styles = StyleSheet.create({ label: { textAlign: "center" } })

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
    const { mode } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          themedStyles.default[mode].label,
          styles.label,
          themedStyles.default[mode][size],
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </Text>
    )
  }
)
ProgressCircleLabel.displayName = "ProgressCircleLabel"
