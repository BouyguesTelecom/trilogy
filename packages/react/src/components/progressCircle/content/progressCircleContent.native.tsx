import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useProgressCircle } from "../progressCircleContext"
import type { ProgressCircleContentProps } from "./progressCircleContent.types"

export type ProgressCircleContentNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressCircleContentProps>

const styles = StyleSheet.create({
  content: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
})

/**
 * ProgressCircleContent is the centered area of a progress circle. It holds the value and the label, and is hidden from assistive technologies because the circle already announces its value.
 * @param children {ReactNode} Content of the center, usually `ProgressCircleValue` and `ProgressCircleLabel`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleContent: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleContentNativeRef>
> = forwardRef<ProgressCircleContentNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    useProgressCircle()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[styles.content, style as StyleProp<ViewStyle>]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {children}
      </View>
    )
  }
)
ProgressCircleContent.displayName = "ProgressCircleContent"
