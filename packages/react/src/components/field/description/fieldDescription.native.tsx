import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"

import { Text, type TextNativeRef } from "../../text/text.native"
import type { FieldDescriptionProps } from "./fieldDescription.types"

export type FieldDescriptionNativeRef = TextNativeRef
type Props = PropsWithChildren<FieldDescriptionProps>

/**
 * FieldDescription explains a field in a smaller `Text` in the secondary color, for example what turning a switch on changes.
 * @param children {ReactNode} Text of the description
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldDescription: ForwardRefExoticComponent<
  Props & RefAttributes<FieldDescriptionNativeRef>
> = forwardRef<FieldDescriptionNativeRef, Props>(
  ({ id, testId, style, children }, ref) => (
    <Text
      ref={ref}
      id={id}
      testId={testId}
      style={style}
      size="sm"
      color="secondary"
    >
      {children}
    </Text>
  )
)
FieldDescription.displayName = "FieldDescription"
