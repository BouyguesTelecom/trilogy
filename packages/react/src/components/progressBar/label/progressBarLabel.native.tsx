import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./progressBarLabel.styles.native"
import type { ProgressBarLabelProps } from "./progressBarLabel.types"

export type ProgressBarLabelNativeRef = ComponentRef<typeof Text>
type Props = PropsWithChildren<ProgressBarLabelProps>

const styles = StyleSheet.create({ text: { flexShrink: 1 } })

/**
 * ProgressBarLabel is the visible label at the top left of a progress bar; it names the progress bar.
 * @param children {ReactNode} Label content
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarLabel: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarLabelNativeRef>
> = forwardRef<ProgressBarLabelNativeRef, Props>(
  ({ testId, style, children }, ref) => {
    const { mode } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        testID={testId}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[
          themedStyles.default[mode].text,
          styles.text,
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </Text>
    )
  }
)
ProgressBarLabel.displayName = "ProgressBarLabel"
