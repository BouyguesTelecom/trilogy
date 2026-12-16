import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { Alignable } from '@/objects/facets/Alignable'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { checkCents } from '@/components/price/PriceHelpers'
import { PriceProps, PriceRef } from '@/components/price/PriceProps'

/**
 * Price Component
 * Displays a price in euros, with an optional struck-through old price, period, mention and overline.
 * @param amount {number} Price amount, negative values are supported
 * @param oldAmount {number} Previous price, displayed struck through before the amount
 * @param mention {string} Mention displayed after the cents (e.g. "(1)*")
 * @param period {string} Period label displayed after the cents (e.g. "month" renders "/month")
 * @param overline {string} Text displayed above the price
 * @param hideCents {boolean} Hides the cents. Default: false.
 * @param level {PriceLevel} Size of the price (ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN, from largest to smallest). Default: ONE on Web, THREE on Native.
 * @param inverted {boolean} Inverted colors for dark backgrounds (Web: `is-inverted` class; Native: also inherited from the inverted context)
 * @param align {Alignable | AlignableValues | Align | AlignValues} Horizontal alignment of the price. Only ALIGNED_START, ALIGNED_CENTER and ALIGNED_END have an effect, Native default: ALIGNED_START.
 * @param children {ReactNode} No effect: the content is built from the other props
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} No effect: not read by the component
 * @param accessibilityLabel {string} Accessibility label. Web: `aria-label` of the amount and text of a screen-reader-only paragraph; Native: label of the price view, default: the formatted price.
 * @param testId {string} Test id (Web: `data-testid` on the amount; Native: `testID`, default: the formatted price)
 * @param id {string} Custom id attribute (Web: root `<div>`; Native: price view)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes, applied on the amount and the old amount
 */
const Price = forwardRef<PriceRef, PriceProps>(
  (
    {
      className,
      id,
      amount,
      mention,
      period,
      hideCents = false,
      level,
      inverted,
      align,
      accessibilityLabel,
      oldAmount,
      overline,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const priceDetailsClasses = hashClass(styled, clsx('price-details'))
    const centsClasses = hashClass(styled, clsx('cents'))
    const periodClasses = hashClass(styled, clsx('period'))
    const overlineClasses = hashClass(styled, clsx('overline'))
    const srOnly = hashClass(styled, clsx('sr-only'))
    const classes = hashClass(styled, clsx('price', inverted && is('inverted'), overline && has('suptitle'), className))
    const classesStrike = hashClass(
      styled,
      clsx('price', inverted && is('inverted'), oldAmount && 'strike', overline && has('suptitle'), className),
    )

    let amountComponent = null
    let oldAmountComponent = null
    const tagAmountComponent = null

    if (oldAmount !== undefined) {
      const isNegativeStrike = oldAmount && oldAmount < 0
      const absoluteAmountStrike = oldAmount && Math.abs(oldAmount)
      const absoluteWholeStrike = absoluteAmountStrike && Math.floor(absoluteAmountStrike)
      const wholeStrike = isNegativeStrike ? (absoluteWholeStrike === 0 ? '-0' : -absoluteWholeStrike) : absoluteWholeStrike

      let cents = checkCents(absoluteAmountStrike.toString().split(/[.,]/)[1]?.substring(0, 2) || '')
      cents = (cents && cents.length === 1 && `${cents}0`) || cents
      const centsDisplayed = (!hideCents && `€${cents}`) || '€'

      oldAmountComponent = (
        <span aria-hidden='true' className={classesStrike} {...others}>
          <span>{`${wholeStrike}`}</span>
          <span className={priceDetailsClasses}>
            <span className={centsClasses}>
              {centsDisplayed === '€' ? <>&nbsp;{centsDisplayed}</> : centsDisplayed}
              {mention && <sup>{mention}</sup>}
            </span>
            {period && <span className={periodClasses}>/{period}</span>}
          </span>
        </span>
      )
    }

    if (amount !== undefined) {
      const isNegative = amount < 0
      const absoluteAmount = Math.abs(amount)
      const absoluteWhole = Math.floor(absoluteAmount)
      const whole = isNegative ? (absoluteWhole === 0 ? '-0' : -absoluteWhole) : absoluteWhole

      let cents = checkCents(absoluteAmount.toString().split(/[.,]/)[1]?.substring(0, 2) || '')
      cents = (cents && cents.length === 1 && `${cents}0`) || cents
      const centsDisplayed = (!hideCents && `€${cents}`) || '€'
      const dataPrice = `${whole}${!hideCents && cents ? `.${cents}` : ''}`

      amountComponent = (
        <span
          aria-hidden='true'
          aria-label={accessibilityLabel}
          className={classes}
          data-price={dataPrice}
          data-testid={testId}
          {...others}
        >
          <span>{`${whole}`}</span>
          <span className={priceDetailsClasses}>
            <span className={centsClasses}>
              {centsDisplayed === '€' ? <>&nbsp;{centsDisplayed}</> : centsDisplayed}
              {mention && <sup>{mention}</sup>}
            </span>
            {period && <span className={periodClasses}>/{period}</span>}
          </span>
        </span>
      )
    }

    return (
      <div
        ref={ref}
        id={id}
        className={hashClass(
          styled,
          clsx(
            'price-container',
            is(`level-${level || '1'}`),
            (align == Alignable.ALIGNED_START && is('justified-start')) ||
              (align == Alignable.ALIGNED_CENTER && is('justified-center')) ||
              (align == Alignable.ALIGNED_END && is('justified-end')) ||
              '',
          ),
        )}
      >
        {overline && <p className={overlineClasses}>{overline}</p>}
        {oldAmountComponent}
        {amountComponent}
        {tagAmountComponent}
        {accessibilityLabel && <p className={srOnly}>{accessibilityLabel}</p>}
      </div>
    )
  },
)

Price.displayName = ComponentName.Price
export default Price
