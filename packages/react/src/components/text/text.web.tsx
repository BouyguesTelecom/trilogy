import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import { TextMarkup, TextSize, type TextProps } from "./text.types"

export type TextRef = HTMLElement
type Props = PropsWithChildren<TextProps>

/**
 * Text Component
 * @param children {ReactNode} Text content
 * @param size {TextSize | `${TextSize}`} Font size: `xs`, `sm`, `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `base`
 * @param color {TextColor | `${TextColor}`} Text color; defaults to `primary`
 * @param fontWeight {TextFontWeight | `${TextFontWeight}`} Font weight: `regular`, `medium`, `semibold`, or `bold`; defaults to `regular`
 * @param accessibilityLabel {string} Accessible label announced by assistive technology
 * @param role {TextRole | `${TextRole}`} Announces the text when it appears: `alert` (urgent) or `status` (polite); unset by default
 * @param id {string} Custom element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {TextMarkup | `${TextMarkup}`} HTML element: `h1`–`h6`, `p`, `span`, or `div`; defaults to `p`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Text: ForwardRefExoticComponent<Props & RefAttributes<TextRef>> =
  forwardRef<TextRef, Props>(
    (
      {
        children,
        size,
        color,
        fontWeight,
        accessibilityLabel,
        className,
        style,
        id,
        testId,
        markup = TextMarkup.p,
        role,
      },
      ref
    ) => {
      const safeSize =
        size === undefined
          ? undefined
          : Object.values(TextSize).includes(size as TextSize)
            ? size
            : TextSize.base
      const Component: ElementType = Object.values(TextMarkup).includes(
        markup as TextMarkup
      )
        ? markup
        : TextMarkup.p
      const classes = useHashClass(
        clsx(
          "text",
          safeSize && `text--size-${safeSize}`,
          color && `text-${color}`,
          fontWeight && `font-weight-${fontWeight}`,
          className
        )
      )

      return (
        <Component
          data-testid={testId}
          ref={ref as Ref<any>}
          id={id}
          className={classes}
          style={style as CSSProperties}
          aria-label={accessibilityLabel}
          role={role}
        >
          {children}
        </Component>
      )
    }
  )

Text.displayName = "Text"
