import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"

import { Text, type TextNativeRef } from "../../text/text.native"
import type { FieldErrorProps } from "./fieldError.types"

export type FieldErrorNativeRef = TextNativeRef
type Props = PropsWithChildren<FieldErrorProps>

/**
 * FieldError tells what is wrong with a field, in a smaller `Text` in the error color. It is announced as soon as it appears, with the `alert` role.
 * @param children {ReactNode} Text of the error
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldError: ForwardRefExoticComponent<
  Props & RefAttributes<FieldErrorNativeRef>
> = forwardRef<FieldErrorNativeRef, Props>(
  ({ id, testId, style, children }, ref) => (
    <Text
      ref={ref}
      id={id}
      testId={testId}
      style={style}
      size="sm"
      color="error"
      role="alert"
    >
      {children}
    </Text>
  )
)
FieldError.displayName = "FieldError"
