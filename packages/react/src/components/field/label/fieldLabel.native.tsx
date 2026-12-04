import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"

import { Label, type LabelNativeRef } from "../../label/label.native"
import type { FieldLabelProps } from "./fieldLabel.types"

export type FieldLabelNativeRef = LabelNativeRef
type Props = PropsWithChildren<FieldLabelProps>

/**
 * FieldLabel names the control of a field. It is a bold `Label`; `htmlFor` is ignored on Native, where the control is pressed through its own container.
 * @param children {ReactNode} Text of the label
 * @param size {LabelSize | `${LabelSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldLabel: ForwardRefExoticComponent<
  Props & RefAttributes<FieldLabelNativeRef>
> = forwardRef<FieldLabelNativeRef, Props>(({ children, ...props }, ref) => (
  <Label ref={ref} {...props}>
    {children}
  </Label>
))
FieldLabel.displayName = "FieldLabel"
