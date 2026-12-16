import { ComponentName } from '@/components/enumsComponentsName'
import { Spacer, SpacerSize } from '@/components/spacer'
import { StatesContext } from '@/context/providerStates'
import { useContext, useMemo, forwardRef } from 'react'
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Alignable } from '@/objects/facets/Alignable'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getTypographyBoldStyle, TypographyBold } from '@/objects/Typography/TypographyBold'
import { PriceLevel } from '@/components/price/PriceEnum'
import { checkCents } from '@/components/price/PriceHelpers'
import { PriceNativeRef, PriceProps } from '@/components/price/PriceProps'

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
const Price = forwardRef<PriceNativeRef, PriceProps>(
  (
    {
      amount,
      mention,
      period,
      hideCents = false,
      level,
      inverted,
      align,
      testId,
      accessibilityLabel,
      oldAmount,
      overline,
      ...others
    },
    ref,
  ): JSX.Element => {
    const statesContext = useContext(StatesContext)

    const isNegative = amount ? amount < 0 : false
    const absoluteAmount = amount ? Math.abs(amount) : 0
    const absoluteWhole = Math.floor(absoluteAmount)
    const whole = isNegative ? (absoluteWhole === 0 ? "-0" : -absoluteWhole) : absoluteWhole

    const cents = checkCents(absoluteAmount.toString().split(/[.,]/)[1]?.substring(0, 2) || '')

    const isNegativeStriked = oldAmount && oldAmount < 0
    const absoluteAmountStriked = oldAmount && Math.abs(oldAmount)
    const absoluteWholeStriked = absoluteAmountStriked && Math.floor(absoluteAmountStriked)
    const wholeStriked = isNegativeStriked ? (absoluteWholeStriked === 0 ? "-0": -(absoluteWholeStriked as number)) : absoluteWholeStriked

    const centsStriked =
      absoluteAmountStriked && checkCents(absoluteAmountStriked.toString().split(/[.,]/)[1]?.substring(0, 2) || '')

    const primaryColor = getColorStyle(TrilogyColor.MAIN)
    const secondaryColor = getColorStyle(TrilogyColor.MAIN)
    const invertedColor = getColorStyle(TrilogyColor.BACKGROUND)
    const neutralColor = getColorStyle(TrilogyColor.FONT_PLACEHOLDER)

    const priceLevel =
      (level == PriceLevel.ONE && 64) ||
      (level == PriceLevel.TWO && 56) ||
      (level == PriceLevel.THREE && 44) ||
      (level == PriceLevel.FOUR && 32) ||
      (level == PriceLevel.FIVE && 28) ||
      (level == PriceLevel.SIX && 24) ||
      (level == PriceLevel.SEVEN && 20) ||
      44

    const centsLevel = priceLevel * 0.4

    const suptitleLevel =
      (level == PriceLevel.ONE && 16) ||
      (level == PriceLevel.TWO && 16) ||
      (level == PriceLevel.THREE && 16) ||
      (level == PriceLevel.FOUR && 14) ||
      (level == PriceLevel.FIVE && 14) ||
      (level == PriceLevel.SIX && 10) ||
      (level == PriceLevel.SEVEN && 10) ||
      16

    const priceLevelStriked =
      (level == PriceLevel.ONE && 44) ||
      (level == PriceLevel.TWO && 32) ||
      (level == PriceLevel.THREE && 28) ||
      (level == PriceLevel.FOUR && 24) ||
      20

    const centsLevelStriked = priceLevelStriked * 0.4

    const color = useMemo(
      () =>
        (inverted && invertedColor) ||
        (statesContext.inverted && invertedColor) ||
        primaryColor ||
        (!inverted && secondaryColor) ||
        primaryColor,
      [inverted, invertedColor, statesContext.inverted, primaryColor, secondaryColor],
    )

    const strikedRotateByLevel = () => {
      return (
        (level == PriceLevel.SEVEN && (hideCents || period) && '-18deg') ||
        (level == PriceLevel.SIX && (hideCents || period) && '-19deg') ||
        (level == PriceLevel.FIVE && (hideCents || period) && '-18deg') ||
        (level == PriceLevel.FOUR && (hideCents || period) && '-16deg') ||
        (level == PriceLevel.THREE && (hideCents || period) && '-16deg') ||
        (level == PriceLevel.TWO && (hideCents || period) && '-16deg') ||
        (level == PriceLevel.ONE && (hideCents || period) && '-15deg') ||
        (level == PriceLevel.ONE && '-17deg') ||
        (level == PriceLevel.TWO && '-18deg') ||
        (level == PriceLevel.THREE && '-20deg') ||
        (level == PriceLevel.FOUR && '-18deg') ||
        (level == PriceLevel.FIVE && '-18deg') ||
        (level == PriceLevel.SIX && '-22deg') ||
        (level == PriceLevel.SEVEN && '-22deg') ||
        (!level && (hideCents || period) && '-15deg') ||
        '-20deg'
      )
    }

    const strikedBottomByLevel = () => {
      return (
        (level == PriceLevel.SEVEN && (hideCents || period) && 12) ||
        (level == PriceLevel.SIX && (hideCents || period) && 15) ||
        (level == PriceLevel.FIVE && (hideCents || period) && 18) ||
        (level == PriceLevel.FOUR && (hideCents || period) && 19) ||
        (level == PriceLevel.THREE && (hideCents || period) && 26) ||
        (level == PriceLevel.TWO && (hideCents || period) && 33) ||
        (level == PriceLevel.ONE && (hideCents || period) && 37) ||
        (level == PriceLevel.ONE && 34) ||
        (level == PriceLevel.TWO && 30) ||
        (level == PriceLevel.THREE && 24) ||
        (level == PriceLevel.FOUR && 18) ||
        (level == PriceLevel.FIVE && 16) ||
        (level == PriceLevel.SIX && 14) ||
        (level == PriceLevel.SEVEN && 12) ||
        (!level && (hideCents || period) && 25) ||
        25
      )
    }

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
        alignSelf:
          (align && align == Alignable.ALIGNED_START && 'flex-start') ||
          (align && align == Alignable.ALIGNED_CENTER && 'center') ||
          (align && align == Alignable.ALIGNED_END && 'flex-end') ||
          'flex-start',
      },
      priceContainer: {
        padding: 0,
        paddingLeft:
          (level == PriceLevel.FIVE && 2) || (level == PriceLevel.SIX && 2) || (level == PriceLevel.SEVEN && 2) || 4,
        flexDirection: 'column',
        justifyContent: 'center',
        width: 'auto',
        position: 'relative',
      },
      price: {
        fontWeight: (level == PriceLevel.SIX && 'normal') || (level == PriceLevel.SEVEN && 'normal') || 'bold',
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
      priceFontSize: {
        fontSize: priceLevel,
      },
      priceFontSizeStriked: {
        fontSize: priceLevelStriked,
      },
      priceColor: {
        color: color,
      },
      priceStrikedColor: {
        color: neutralColor,
      },
      cents: {
        fontWeight: 'bold',
        color: color,
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
      centsFontSize: {
        fontSize: centsLevel,
      },
      centsFontSizeStriked: {
        fontSize: centsLevelStriked,
      },
      period: {
        color: color,
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
      periodFontSize: {
        fontSize: centsLevel,
      },
      periodFontSizeStriked: {
        fontSize: centsLevelStriked,
      },
      inlinePeriod: {
        color: color,
        fontSize: priceLevel,
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
      striked: {
        position: 'absolute',
        height: 1,
        backgroundColor: (inverted && invertedColor) || neutralColor,
        width: period ? '96%' : '100%',
        transform: [{ rotate: strikedRotateByLevel() }],
        bottom: strikedBottomByLevel(),
        left: 1,
        zIndex: 20,
      },
      suptitle: {
        fontSize: suptitleLevel,
        paddingLeft: 4,
        marginBottom: -3,
        color: color,
        textAlign:
          (align === Alignable.ALIGNED_CENTER && 'center') ||
          (align === Alignable.ALIGNED_END && 'right') ||
          'left',
      },
      tag: {
        paddingTop:
          (level && level > 3 && 1) ||
          (level && level == 1 && 16) ||
          (level && level == 2 && 12) ||
          (level && level == 3 && 10) ||
          10,
        paddingBottom:
          (level && level > 3 && 1) ||
          (level && level == 1 && 16) ||
          (level && level == 2 && 12) ||
          (level && level == 3 && 10) ||
          10,
        paddingRight: level && level < 4 ? 10 : 6,
        paddingLeft: level && level < 4 ? 10 : 6,
        padding: level && level > 3 ? 4 : 8,
        borderRadius: 6,
        backgroundColor: getColorStyle(TrilogyColor.ACCENT),
        flexDirection: 'row',
      },
      tagArrow: {
        width: level && level > 3 ? 8 : 10,
        height: level && level > 3 ? 8 : 10,
        backgroundColor: getColorStyle(TrilogyColor.ACCENT),
        borderRadius: level && level > 3 ? 2 : 3,
        transform: [{ rotate: '45deg' }],
        marginRight: level && level > 3 ? -5 : -6,
      },
      tagTextAmount: {
        lineHeight: 0,
        fontSize: (level && level == 1 && 24) || (level && level == 2 && 18) || (level && level == 3 && 16) || 11,
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
      tagTextPeriod: {
        alignSelf: level && level < 4 ? 'flex-end' : 'center',
        fontSize: (level && level == 1 && 13) || (level && level == 2 && 10) || (level && level == 3 && 8) || 11,
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
      },
    })

    const priceText = `${whole}€${hideCents ? cents : ''}${mention ? mention : ''}${period ? ` / ${period}` : ''}`
    const priceTestId = testId ? testId : priceText ? priceText : 'NotSpecified'
    const priceAccessibilityLabel = accessibilityLabel ? accessibilityLabel : priceText ? priceText : 'NotSpecified'

    return (
      <View ref={ref}>
        {overline && <Text style={[styles.suptitle]}>{overline}</Text>}

        <View>
          <View
            style={[styles.container]}
            accessible={!!priceAccessibilityLabel}
            accessibilityLabel={priceAccessibilityLabel}
            testID={priceTestId}
            {...others}
          >
            {
              <>
                {oldAmount !== undefined && (
                  <View style={[{ flexDirection: 'row' }]}>
                    {oldAmount !== undefined && <Text style={[styles.striked]}></Text>}
                    <View style={[styles.priceContainer]}>
                      <Text
                        style={[styles.price, styles.priceFontSizeStriked, styles.priceStrikedColor]}
                      >{`${wholeStriked}`}</Text>
                    </View>
                    <View style={[styles.priceContainer]}>
                      <Text style={[styles.cents, styles.centsFontSizeStriked, styles.priceStrikedColor]}>
                        €{!hideCents && (centsStriked || '00')}
                        {mention && mention}
                      </Text>
                      <Text style={[styles.period, styles.periodFontSizeStriked, styles.priceStrikedColor]}>
                        {period && `/${period}`}
                      </Text>
                    </View>
                  </View>
                )}
                {amount !== undefined && oldAmount !== undefined && <Spacer horizontal size={SpacerSize.ONE} />}
                {amount !== undefined && (
                  <View style={[{ flexDirection: 'row' }]}>
                    <View style={[styles.priceContainer]}>
                      <Text style={[styles.price, styles.priceFontSize, styles.priceColor]}>{`${whole}`}</Text>
                    </View>
                    <View style={[styles.priceContainer]}>
                      <Text style={[styles.cents, styles.centsFontSize, styles.priceColor]}>
                        €{!hideCents && (cents || '00')}
                        {mention && mention}
                      </Text>
                      <Text style={[styles.period, styles.periodFontSize, styles.priceColor]}>
                        {period && `/${period}`}
                      </Text>
                    </View>
                  </View>
                )}
              </>
            }
          </View>
        </View>
      </View>
    )
  },
)

Price.displayName = ComponentName.Price

export default Price
