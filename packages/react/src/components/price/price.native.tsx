import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import {
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./price.styles.native"
import {
  PriceCents,
  PriceSize,
  PriceVariant,
  type PriceProps,
} from "./price.types"
import { getPriceLabel, getPriceParts } from "./priceParts"
import { PriceStrike } from "./priceStrike.native"

export type PriceNativeRef = ComponentRef<typeof View>

const capitalize = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1)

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
    const { mode } = useTrilogyContext()
    const inline = variant === PriceVariant.inline
    const sizeKey = size as PriceSize
    const sizeSuffix = capitalize(sizeKey)
    const colorSuffix = capitalize(color)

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

    const renderInline = () => (
      <View style={themedStyles.default[mode].inlineRow}>
        {old && (
          <PriceStrike
            lineStyle={
              themedStyles.default[mode][`strike${colorSuffix}`] as ViewStyle
            }
          >
            <Text>
              <Text
                style={[
                  themedStyles.default[mode][`old${sizeSuffix}`],
                  themedStyles.default[mode][`muted${colorSuffix}`],
                ]}
              >
                {old.sign}
                {old.integer}
              </Text>
              <Text
                style={[
                  themedStyles.default[mode][`old${sizeSuffix}`],
                  themedStyles.default[mode][`muted${colorSuffix}`],
                ]}
              >
                {currency}
                {old.cents}
              </Text>
              {period && (
                <Text
                  style={[
                    themedStyles.default[mode][`inlineOldPeriod${sizeSuffix}`],
                    themedStyles.default[mode][`muted${colorSuffix}`],
                  ]}
                >
                  /{period}
                </Text>
              )}
            </Text>
          </PriceStrike>
        )}
        <Text>
          <Text
            style={[
              themedStyles.default[mode][`amount${sizeSuffix}`],
              themedStyles.default[mode][`colors${colorSuffix}`],
            ]}
          >
            {current.sign}
            {current.integer}
          </Text>
          <Text
            style={[
              themedStyles.default[mode][`amount${sizeSuffix}`],
              themedStyles.default[mode][`colors${colorSuffix}`],
            ]}
          >
            {currency}
            {current.cents}
          </Text>
          {period && (
            <Text
              style={[
                themedStyles.default[mode][`inlinePeriod${sizeSuffix}`],
                themedStyles.default[mode][`colors${colorSuffix}`],
              ]}
            >
              /{period}
            </Text>
          )}
          {mention && (
            <Text
              style={[
                themedStyles.default[mode][`amount${sizeSuffix}`],
                themedStyles.default[mode][`colors${colorSuffix}`],
              ]}
            >
              {mention}
            </Text>
          )}
        </Text>
      </View>
    )

    const renderStacked = () => (
      <View style={themedStyles.default[mode].row}>
        {old && (
          <PriceStrike
            style={themedStyles.default[mode].group}
            lineStyle={
              themedStyles.default[mode][`strike${colorSuffix}`] as ViewStyle
            }
          >
            <Text
              style={[
                themedStyles.default[mode][`old${sizeSuffix}`],
                themedStyles.default[mode][`muted${colorSuffix}`],
              ]}
            >
              {old.sign}
              {old.integer}
            </Text>
            <View style={themedStyles.default[mode].side}>
              <Text
                style={[
                  themedStyles.default[mode][`oldSuffix${sizeSuffix}`],
                  themedStyles.default[mode][`muted${colorSuffix}`],
                ]}
              >
                {currency}
                {old.cents}
              </Text>
              {period && (
                <Text
                  style={[
                    themedStyles.default[mode][`oldPeriod${sizeSuffix}`],
                    themedStyles.default[mode][`muted${colorSuffix}`],
                  ]}
                >
                  /{period}
                </Text>
              )}
            </View>
          </PriceStrike>
        )}
        <View style={themedStyles.default[mode].group}>
          <Text
            style={[
              themedStyles.default[mode][`amount${sizeSuffix}`],
              themedStyles.default[mode][`colors${colorSuffix}`],
            ]}
          >
            {current.sign}
            {current.integer}
          </Text>
          <View style={themedStyles.default[mode].side}>
            <View style={themedStyles.default[mode].top}>
              <Text
                style={[
                  themedStyles.default[mode][`suffix${sizeSuffix}`],
                  themedStyles.default[mode][`colors${colorSuffix}`],
                ]}
              >
                {currency}
                {current.cents}
              </Text>
              {mention && (
                <Text
                  style={[
                    themedStyles.default[mode][`suffix${sizeSuffix}`],
                    themedStyles.default[mode][`colors${colorSuffix}`],
                  ]}
                >
                  {mention}
                </Text>
              )}
            </View>
            {period && (
              <Text
                style={[
                  themedStyles.default[mode][`period${sizeSuffix}`],
                  themedStyles.default[mode][`colors${colorSuffix}`],
                ]}
              >
                /{period}
              </Text>
            )}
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
        style={[
          themedStyles.default[mode].container,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {label && (
          <Text
            style={[
              themedStyles.default[mode][`label${sizeSuffix}`],
              themedStyles.default[mode][`muted${colorSuffix}`],
            ]}
          >
            {label}
          </Text>
        )}
        {inline ? renderInline() : renderStacked()}
      </View>
    )
  }
)
Price.displayName = "Price"
