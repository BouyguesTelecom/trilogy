import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { themedStyles } from "./sample.styles.native"
import type { SampleProps } from "./sample.types"

export type SampleNativeRef = ComponentRef<typeof Text>

/** Sample displays secondary example text below a form label.
 * @param children {ReactNode} Example or supplementary text
 * @param accessibilityLabel {string} Accessible label when the visible content needs clarification
 * @param id {string} Element identifier, for example when referenced by a control description
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Sample: ForwardRefExoticComponent<
  PropsWithChildren<SampleProps> & RefAttributes<SampleNativeRef>
> = forwardRef<SampleNativeRef, PropsWithChildren<SampleProps>>(
  ({ children, id, testId, accessibilityLabel, style }, ref) => {
    const { mode, theme } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel}
        style={[themedStyles[theme][mode].text, style as StyleProp<TextStyle>]}
      >
        {children}
      </Text>
    )
  }
)

Sample.displayName = "Sample"
