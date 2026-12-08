import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import { LabelSize, type LabelProps } from "./label.types"

export type LabelRef = HTMLLabelElement
type Props = PropsWithChildren<LabelProps>

/**
 * Label names a form control. It is bold and in the primary text color; only its size changes.
 * @param children {ReactNode} Text of the label
 * @param size {LabelSize | `${LabelSize}`} Optional font-size override: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to base typography from SCSS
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
export const Label: ForwardRefExoticComponent<Props & RefAttributes<LabelRef>> =
  forwardRef<LabelRef, Props>(
    (
      {
        children,
        size,
        htmlFor,
        accessibilityLabel,
        id,
        testId,
        className,
        style,
      },
      ref
    ) => {
      const safeSize =
        size === undefined
          ? undefined
          : Object.values(LabelSize).includes(size as LabelSize)
            ? size
            : LabelSize.base
      const classes = useHashClass(
        clsx("label", safeSize && `label--size-${safeSize}`, className)
      )

      return (
        <label
          ref={ref}
          id={id}
          data-testid={testId}
          htmlFor={htmlFor}
          className={classes}
          style={style as CSSProperties}
          aria-label={accessibilityLabel}
        >
          {children}
        </label>
      )
    }
  )
Label.displayName = "Label"
