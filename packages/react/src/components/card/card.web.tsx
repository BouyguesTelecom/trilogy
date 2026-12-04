import {
  forwardRef,
  useId,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { CardOrientation, type CardProps } from "./card.types"

/** Card Component
 * @param children {ReactNode} Card sections: CardHeader, CardImage and CardContent
 * @param variant {CardVariant} Surface treatment: `shadow`, `outlined` or `accent-start`; omitted adds none
 * @param orientation {CardOrientation} Layout direction: `vertical` or `horizontal`; defaults to vertical
 * @param borderRadius {CardBorderRadius} Corner radius token (`full`, `lg`, `md`, `sm`, `xs`, `none`); omitted keeps `lg`
 * @param padding {CardPadding} Padding spacing token (`xxxl` to `none`); omitted adds none
 * @param href {string} Link destination
 * @param onClick {(event: ClickEvent) => void} Called with the original activation event
 * @param accessibilityLabel {string} Accessible name for the interactive card
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Card: ForwardRefExoticComponent<
  PropsWithChildren<CardProps> &
    RefAttributes<HTMLDivElement | HTMLAnchorElement>
> = forwardRef<
  HTMLDivElement | HTMLAnchorElement,
  PropsWithChildren<CardProps>
>(
  (
    {
      children,
      variant,
      orientation = CardOrientation.vertical,
      borderRadius,
      padding,
      id,
      testId,
      className,
      style,
      href,
      onClick,
      accessibilityLabel,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx(
        "card",
        variant && `card--${variant}`,
        `card--${orientation}`,
        borderRadius && `radius-${borderRadius}`,
        padding && `spacing-${padding}`,
        className
      )
    )
    const generatedId = useId()
    const cardId = id ?? generatedId
    const actionClass = useHashClass("card-action")
    if (href !== undefined) {
      return (
        <a
          ref={ref as Ref<HTMLAnchorElement>}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          href={href}
          onClick={onClick}
          aria-label={accessibilityLabel}
        >
          {children}
        </a>
      )
    }
    return (
      <div
        ref={ref as Ref<HTMLDivElement>}
        id={onClick ? cardId : id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
        {onClick && (
          <button
            type="button"
            className={actionClass}
            onClick={onClick}
            aria-label={accessibilityLabel}
            aria-labelledby={accessibilityLabel ? undefined : cardId}
          />
        )}
      </div>
    )
  }
)
Card.displayName = "Card"
