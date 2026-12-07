import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { Title } from "../../title"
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
  PropsWithChildren<ModalTitleProps> & RefAttributes<HTMLHeadingElement>
> = forwardRef<HTMLHeadingElement, PropsWithChildren<ModalTitleProps>>(
  (
    { children, id, testId, className, style, markup = ModalTitleMarkup.h1 },
    ref
  ) => {
    return (
      <Title
        ref={ref}
        id={id}
        testId={testId}
        className={clsx("modal-title", className)}
        style={style}
        markup={markup}
        size="xxl"
      >
        {children}
      </Title>
    )
  }
)
ModalTitle.displayName = "ModalTitle"
