import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { Label, type LabelRef } from "../../label/label.web"
import type { FieldLabelProps } from "./fieldLabel.types"

export type FieldLabelRef = LabelRef
type Props = PropsWithChildren<FieldLabelProps>

/**
 * FieldLabel names the control of a field. It is a bold `Label`: link it to the control with `htmlFor`, which takes the `id` of the control, so a click on the label activates the control and the control takes it as its name.
 * @param children {ReactNode} Text of the label
 * @param size {LabelSize | `${LabelSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param htmlFor {string} Identifier of the control the label is linked to
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldLabel: ForwardRefExoticComponent<
  Props & RefAttributes<FieldLabelRef>
> = forwardRef<FieldLabelRef, Props>(
  ({ className, children, ...props }, ref) => (
    <Label ref={ref} className={clsx("field-label", className)} {...props}>
      {children}
    </Label>
  )
)
FieldLabel.displayName = "FieldLabel"
