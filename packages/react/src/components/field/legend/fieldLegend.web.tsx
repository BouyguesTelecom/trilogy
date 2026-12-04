import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { FieldLegendProps } from "./fieldLegend.types"

export type FieldLegendRef = HTMLLegendElement
type Props = PropsWithChildren<FieldLegendProps>

/**
 * FieldLegend names a `FieldSet`. It is bold, like a label, and it is the first child of the set.
 * @param children {ReactNode} Text of the legend
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldLegend: ForwardRefExoticComponent<
  Props & RefAttributes<FieldLegendRef>
> = forwardRef<FieldLegendRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("field-legend", className))

    return (
      <legend
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </legend>
    )
  }
)
FieldLegend.displayName = "FieldLegend"
