import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { Text, type TextRef } from "../../text/text.web"
import type { FieldErrorProps } from "./fieldError.types"

export type FieldErrorRef = TextRef
type Props = PropsWithChildren<FieldErrorProps>

/**
 * FieldError tells what is wrong with a field, in a smaller `Text` in the error color. It is announced as soon as it appears, with the `alert` role.
 * @param children {ReactNode} Text of the error
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TextMarkup | `${TextMarkup}`} HTML element: `h1`–`h6`, `p`, `span`, or `div`; defaults to `p`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldError: ForwardRefExoticComponent<
  Props & RefAttributes<FieldErrorRef>
> = forwardRef<FieldErrorRef, Props>(
  ({ markup, id, testId, className, style, children }, ref) => (
    <Text
      ref={ref}
      id={id}
      testId={testId}
      className={clsx("field-error", className)}
      style={style}
      size="sm"
      color="error"
      markup={markup}
      role="alert"
    >
      {children}
    </Text>
  )
)
FieldError.displayName = "FieldError"
