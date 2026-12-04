import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { FieldSetProps } from "./fieldSet.types"

export type FieldSetRef = HTMLFieldSetElement
type Props = PropsWithChildren<FieldSetProps>

/**
 * FieldSet gathers related fields under a `FieldLegend`. It is a `fieldset` on Web and a group on Native, so assistive technologies announce the legend with each field.
 * @param children {ReactNode} A `FieldLegend` and `Field` children
 * @param accessibilityLabel {string} Accessible name of the set
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldSet: ForwardRefExoticComponent<
  Props & RefAttributes<FieldSetRef>
> = forwardRef<FieldSetRef, Props>(
  ({ accessibilityLabel, id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("field-set", className))

    return (
      <fieldset
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-label={accessibilityLabel}
      >
        {children}
      </fieldset>
    )
  }
)
FieldSet.displayName = "FieldSet"
