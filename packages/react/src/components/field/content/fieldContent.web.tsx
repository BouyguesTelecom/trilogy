import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { FieldContentProps } from "./fieldContent.types"

export type FieldContentRef = HTMLDivElement
type Props = PropsWithChildren<FieldContentProps>

/**
 * FieldContent groups the label, the description and the error of a field in a column, next to the control. In a horizontal `Field` it sits next to the control.
 * @param children {ReactNode} A `FieldLabel`, a `FieldDescription`, a `FieldError`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldContent: ForwardRefExoticComponent<
  Props & RefAttributes<FieldContentRef>
> = forwardRef<FieldContentRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("field-content", className))

    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </div>
    )
  }
)
FieldContent.displayName = "FieldContent"
