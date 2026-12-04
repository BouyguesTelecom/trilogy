import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import {
  FieldAlignItems,
  FieldJustifyContent,
  FieldOrientation,
  type FieldProps,
} from "./field.types"

export type FieldRef = HTMLDivElement
type Props = PropsWithChildren<FieldProps>

/**
 * Field arranges a control with its label, description and error. Vertically, the parts are stacked; horizontally, they sit in a row, the control next to the content. `alignItems` and `justifyContent` place them, and are unset by default.
 * @param children {ReactNode} A `FieldContent` and the control, or a `FieldLabel`, the control, a `FieldDescription` and a `FieldError`
 * @param orientation {FieldOrientation | `${FieldOrientation}`} Layout axis: `horizontal` or `vertical`; defaults to `vertical`
 * @param alignItems {FieldAlignItems | `${FieldAlignItems}`} Aligns the parts on the cross axis: `center`, `flex-start`, `flex-end` or `stretch`; unset by default
 * @param justifyContent {FieldJustifyContent | `${FieldJustifyContent}`} Distributes the parts on the main axis: `center`, `flex-start`, `flex-end`, `space-between` or `space-around`; unset by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Field: ForwardRefExoticComponent<Props & RefAttributes<FieldRef>> =
  forwardRef<FieldRef, Props>(
    (
      {
        orientation = FieldOrientation.vertical,
        alignItems,
        justifyContent,
        id,
        testId,
        className,
        style,
        children,
      },
      ref
    ) => {
      const safeOrientation = Object.values(FieldOrientation).includes(
        orientation as FieldOrientation
      )
        ? orientation
        : FieldOrientation.vertical
      const classes = useHashClass(
        clsx(
          "field",
          `field--${safeOrientation}`,
          alignItems &&
            Object.values(FieldAlignItems).includes(
              alignItems as FieldAlignItems
            ) &&
            `field--align-items-${alignItems}`,
          justifyContent &&
            Object.values(FieldJustifyContent).includes(
              justifyContent as FieldJustifyContent
            ) &&
            `field--justify-content-${justifyContent}`,
          className
        )
      )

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
Field.displayName = "Field"
