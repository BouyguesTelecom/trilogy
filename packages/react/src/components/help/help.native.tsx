import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { themedStyles } from "./help.styles.native"
import type { HelpProps } from "./help.types"

export type HelpNativeRef = ComponentRef<typeof Text>

/** Help displays supporting or validation text below a form control.
 * @param children {ReactNode} Supporting or validation text
 * @param status {HelpStatus | `${HelpStatus}`} Semantic validation color: `success`, `warning`, or `error`
 * @param disabled {boolean} Uses the disabled text color; defaults to false
 * @param accessibilityLabel {string} Accessible label when the visible content needs clarification
 * @param id {string} Element identifier, for example when referenced by a control description
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Help: ForwardRefExoticComponent<
  PropsWithChildren<HelpProps> & RefAttributes<HelpNativeRef>
> = forwardRef<HelpNativeRef, PropsWithChildren<HelpProps>>(
  (
    { children, id, testId, accessibilityLabel, style, status, disabled },
    ref
  ) => {
    const { mode, theme } = useTrilogyContext()
    return (
      <Text
        ref={ref}
        nativeID={id}
        testID={testId}
        accessibilityRole="text"
        accessibilityLabel={accessibilityLabel}
        style={[
          themedStyles[theme][mode].text,
          status && themedStyles[theme][mode][status],
          disabled && themedStyles[theme][mode].disabled,
          style as StyleProp<TextStyle>,
        ]}
      >
        {children}
      </Text>
    )
  }
)

Help.displayName = "Help"
