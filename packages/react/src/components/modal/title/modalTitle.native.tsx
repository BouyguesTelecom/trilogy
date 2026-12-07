import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { Title } from "../../title/title.native"
import { useModalTitleStyles } from "./modalTitle.styles.native"
import { ModalTitleMarkup, type ModalTitleProps } from "./modalTitle.types"

/** ModalTitle renders Trilogy Title typography at size `xxl`.
 * @param children {ReactNode} Title content
 * @param id {string} Title identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {ModalTitleMarkup | `${ModalTitleMarkup}`} HTML element; defaults to `h1`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ModalTitle: ForwardRefExoticComponent<
  PropsWithChildren<ModalTitleProps> & RefAttributes<ComponentRef<typeof Text>>
> = forwardRef<ComponentRef<typeof Text>, PropsWithChildren<ModalTitleProps>>(
  ({ children, id, testId, style, markup = ModalTitleMarkup.h1 }, ref) => {
    const styles = useModalTitleStyles()
    return (
      <Title
        ref={ref}
        id={id}
        testId={testId}
        style={[styles.base.text, style as StyleProp<TextStyle>]}
        markup={markup}
        size="xxl"
      >
        {children}
      </Title>
    )
  }
)
ModalTitle.displayName = "ModalTitle"
