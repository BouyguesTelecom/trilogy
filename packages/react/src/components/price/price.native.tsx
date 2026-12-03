import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type TextStyle } from "react-native"

import { usePriceStyles } from "./price.styles.native"
import {
  PriceCents,
  PriceSize,
  PriceVariant,
  type PriceProps,
} from "./price.types"
import { getPriceLabel, getPriceParts } from "./priceParts"
import { PriceStrike } from "./priceStrike.native"

export type PriceNativeRef = ComponentRef<typeof View>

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
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Price: ForwardRefExoticComponent<
  PriceProps & RefAttributes<PriceNativeRef>
> = forwardRef<PriceNativeRef, PriceProps>(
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
      style,
    },
    ref
  ) => {
    const styles = usePriceStyles()
    const inline = variant === PriceVariant.inline
    const sizeKey = size as PriceSize

    const current = useMemo(() => getPriceParts(amount, cents), [amount, cents])
    const old = useMemo(
      () => (oldAmount === undefined ? null : getPriceParts(oldAmount, cents)),
      [oldAmount, cents]
    )
    const name = useMemo(
      () =>
        accessibilityLabel ??
        getPriceLabel({
          label,
          amount,
          oldAmount,
          cents,
          currency,
          period,
          mention,
        }),
      [
        accessibilityLabel,
        label,
        amount,
        oldAmount,
        cents,
        currency,
        period,
        mention,
      ]
    )

    const text = useMemo(() => {
      const colorStyle = styles.colors[color as keyof typeof styles.colors]
      const mutedStyle = styles.muted[color as keyof typeof styles.muted]
      return {
        label: [styles.label[sizeKey], mutedStyle] as StyleProp<TextStyle>,
        amount: [styles.amount[sizeKey], colorStyle] as StyleProp<TextStyle>,
        suffix: [
          inline ? styles.amount[sizeKey] : styles.suffix[sizeKey],
          colorStyle,
        ] as StyleProp<TextStyle>,
        period: [
          inline ? styles.inlinePeriod[sizeKey] : styles.period[sizeKey],
          colorStyle,
        ] as StyleProp<TextStyle>,
        strike: styles.strike[color as keyof typeof styles.strike],
        oldAmount: [styles.old[sizeKey], mutedStyle] as StyleProp<TextStyle>,
        oldSuffix: [
          inline ? styles.old[sizeKey] : styles.oldSuffix[sizeKey],
          mutedStyle,
        ] as StyleProp<TextStyle>,
        oldPeriod: [
          inline ? styles.inlineOldPeriod[sizeKey] : styles.oldPeriod[sizeKey],
          mutedStyle,
        ] as StyleProp<TextStyle>,
      }
    }, [styles, color, sizeKey, inline])
    const containerStyle = useMemo(
      () => [styles.base.container, style as StyleProp<TextStyle>],
      [styles, style]
    )

    const renderInline = () => (
      <View style={styles.base.inlineRow}>
        {old && (
          <PriceStrike lineStyle={text.strike}>
            <Text>
              <Text style={text.oldAmount}>
                {old.sign}
                {old.integer}
              </Text>
              <Text style={text.oldSuffix}>
                {currency}
                {old.cents}
              </Text>
              {period && <Text style={text.oldPeriod}>/{period}</Text>}
            </Text>
          </PriceStrike>
        )}
        <Text>
          <Text style={text.amount}>
            {current.sign}
            {current.integer}
          </Text>
          <Text style={text.suffix}>
            {currency}
            {current.cents}
          </Text>
          {period && <Text style={text.period}>/{period}</Text>}
          {mention && <Text style={text.suffix}>{mention}</Text>}
        </Text>
      </View>
    )

    const renderStacked = () => (
      <View style={styles.base.row}>
        {old && (
          <PriceStrike style={styles.base.group} lineStyle={text.strike}>
            <Text style={text.oldAmount}>
              {old.sign}
              {old.integer}
            </Text>
            <View style={styles.base.side}>
              <Text style={text.oldSuffix}>
                {currency}
                {old.cents}
              </Text>
              {period && <Text style={text.oldPeriod}>/{period}</Text>}
            </View>
          </PriceStrike>
        )}
        <View style={styles.base.group}>
          <Text style={text.amount}>
            {current.sign}
            {current.integer}
          </Text>
          <View style={styles.base.side}>
            <View style={styles.base.top}>
              <Text style={text.suffix}>
                {currency}
                {current.cents}
              </Text>
              {mention && <Text style={text.suffix}>{mention}</Text>}
            </View>
            {period && <Text style={text.period}>/{period}</Text>}
          </View>
        </View>
      </View>
    )

    return (
      <View
        ref={ref}
        accessible
        accessibilityRole="text"
        accessibilityLabel={name}
        nativeID={id}
        testID={testId}
        style={containerStyle}
      >
        {label && <Text style={text.label}>{label}</Text>}
        {inline ? renderInline() : renderStacked()}
      </View>
    )
  }
)
Price.displayName = "Price"
