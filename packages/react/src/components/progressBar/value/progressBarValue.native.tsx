import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useProgressBar } from "../progressBarContext"
import { themedStyles } from "./progressBarValue.styles.native"
import type { ProgressBarValueProps } from "./progressBarValue.types"

export type ProgressBarValueNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressBarValueProps>

const styles = StyleSheet.create({ text: { marginLeft: "auto" } })

/**
 * ProgressBarValue shows the current value of a progress bar at the top right; the progress bar already announces it, so it is hidden from assistive technologies.
 * @param children {ReactNode} Replaces the current value; defaults to the value of the bar, formatted by `getValueText`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarValue: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarValueNativeRef>
> = forwardRef<ProgressBarValueNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { text } = useProgressBar()
    const { mode } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[
          styles.text,
          themedStyles.default[mode].text,
          style as StyleProp<TextStyle>,
        ]}
      >
        {children ?? text}
      </Text>
    )
  }
)
ProgressBarValue.displayName = "ProgressBarValue"
