import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { Text, type TextRef } from "../../text/text.web"
import type { FieldDescriptionProps } from "./fieldDescription.types"

export type FieldDescriptionRef = TextRef
type Props = PropsWithChildren<FieldDescriptionProps>

/**
 * FieldDescription explains a field in a smaller `Text` in the secondary color, for example what turning a switch on changes.
 * @param children {ReactNode} Text of the description
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TextMarkup | `${TextMarkup}`} HTML element: `h1`–`h6`, `p`, `span`, or `div`; defaults to `p`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldDescription: ForwardRefExoticComponent<
  Props & RefAttributes<FieldDescriptionRef>
> = forwardRef<FieldDescriptionRef, Props>(
  ({ markup, id, testId, className, style, children }, ref) => (
    <Text
      ref={ref}
      id={id}
      testId={testId}
      className={clsx("field-description", className)}
      style={style}
      size="sm"
      color="secondary"
      markup={markup}
    >
      {children}
    </Text>
  )
)
FieldDescription.displayName = "FieldDescription"
