import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { FieldGroupProps } from "./fieldGroup.types"

export type FieldGroupRef = HTMLDivElement
type Props = PropsWithChildren<FieldGroupProps>

/**
 * FieldGroup stacks several fields, or sets of fields, with the space between groups of controls.
 * @param children {ReactNode} `Field` and `FieldSet` children
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const FieldGroup: ForwardRefExoticComponent<
  Props & RefAttributes<FieldGroupRef>
> = forwardRef<FieldGroupRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("field-group", className))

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
FieldGroup.displayName = "FieldGroup"
