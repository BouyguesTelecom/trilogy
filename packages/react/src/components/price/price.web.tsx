import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type ReactElement,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import {
  PriceCents,
  PriceSize,
  PriceVariant,
  type PriceProps,
} from "./price.types"
import { getPriceLabel, getPriceParts } from "./priceParts"

/**
 * Price displays an amount with its cents, period, mention, label and old amount.
 * @param amount {number} Amount to display, for example `24.99`
 * @param oldAmount {number} Former amount, displayed struck through before the amount
 * @param label {string} Text displayed above the price
 * @param size {PriceSize | `${PriceSize}`} Size: `base`, `md`, `lg`, `xl`, `xxl`, `xxxl`, or `xxxxl`; defaults to `xxl`
 * @param variant {PriceVariant | `${PriceVariant}`} Layout: `default` stacks the cents and the period next to the amount, `inline` puts everything on one line; defaults to `default`
 * @param color {TextColor | `${TextColor}`} Price color; defaults to `primary`
 * @param cents {PriceCents | `${PriceCents}`} Cents display: `auto` when the amount has some, `always` even when `00` or `01`, `never`; defaults to `auto`
 * @param period {string} Billing period displayed as `/<period>`
 * @param mention {string} Reference displayed next to the cents, for example `(1)`
 * @param currency {string} Currency symbol; defaults to `€`
 * @param accessibilityLabel {string} Accessible name replacing the one built from the price
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Price: ForwardRefExoticComponent<
  PriceProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PriceProps>(
  (
    {
      amount,
      oldAmount,
      label,
      size = PriceSize.xxl,
      variant = PriceVariant.default,
      color = "primary",
      cents = PriceCents.auto,
      period,
      mention,
      currency = "€",
      accessibilityLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx(
        "price",
        `price--size-${size}`,
        `price--color-${color}`,
        variant === PriceVariant.inline && "price--inline",
        className
      )
    )
    const textClass = useHashClass("price-text")
    const visualClass = useHashClass("price-visual")
    const labelClass = useHashClass("price-label")
    const rowClass = useHashClass("price-row")
    const oldClass = useHashClass("price-old")
    const currentClass = useHashClass("price-current")
    const amountClass = useHashClass("price-amount")
    const sideClass = useHashClass("price-side")
    const topClass = useHashClass("price-top")
    const centsClass = useHashClass("price-cents")
    const mentionClass = useHashClass("price-mention")
    const periodClass = useHashClass("price-period")

    const renderPrice = (
      value: number,
      withMention: boolean
    ): ReactElement[] => {
      const parts = getPriceParts(value, cents)
      return [
        <span key="amount" className={amountClass}>
          {parts.sign}
          {parts.integer}
        </span>,
        <span key="side" className={sideClass}>
          <span className={topClass}>
            <span className={centsClass}>
              {currency}
              {parts.cents}
            </span>
            {withMention && mention && (
              <span className={mentionClass}>{mention}</span>
            )}
          </span>
          {period && <span className={periodClass}>/{period}</span>}
        </span>,
      ]
    }

    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        <span className={textClass}>
          {accessibilityLabel ??
            getPriceLabel({
              label,
              amount,
              oldAmount,
              cents,
              currency,
              period,
              mention,
            })}
        </span>
        <span className={visualClass} aria-hidden="true">
          {label && <span className={labelClass}>{label}</span>}
          <span className={rowClass}>
            {oldAmount !== undefined && (
              <del className={oldClass}>{renderPrice(oldAmount, false)}</del>
            )}
            <span className={currentClass}>{renderPrice(amount, true)}</span>
          </span>
        </span>
      </div>
    )
  }
)
Price.displayName = "Price"
