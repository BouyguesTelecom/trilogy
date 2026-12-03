import { PriceCents } from "./price.types"

export interface PriceParts {
  sign: string
  integer: string
  /** Two digits, or `null` when the cents are hidden. */
  cents: string | null
}

/** Splits an amount into integer part and cents, rounding to the nearest cent. */
export function getPriceParts(
  amount: number,
  cents: PriceCents | `${PriceCents}`
): PriceParts {
  const valid = Number.isFinite(amount) ? amount : 0
  // Shifting the decimal point in the string avoids 1.005 * 100 = 100.49999.
  const shifted = Number(`${Math.abs(valid)}e2`)
  const total = Math.round(
    Number.isNaN(shifted) ? Math.abs(valid) * 100 : shifted
  )
  const fraction = total % 100
  const shown =
    cents === PriceCents.always || (cents === PriceCents.auto && fraction !== 0)
  return {
    sign: valid < 0 && total > 0 ? "-" : "",
    integer: String(Math.floor(total / 100)),
    cents: shown ? String(fraction).padStart(2, "0") : null,
  }
}

interface PriceTextOptions {
  parts: PriceParts
  currency: string
  period?: string
  mention?: string
}

/** Plain text of one price, used as the accessible name. */
export function getPriceText({
  parts,
  currency,
  period,
  mention,
}: PriceTextOptions): string {
  const amount = `${parts.sign}${parts.integer}${parts.cents === null ? "" : `.${parts.cents}`}`
  return [amount, currency, period && `/${period}`, mention]
    .filter(Boolean)
    .join(" ")
}

interface PriceLabelOptions {
  label?: string
  amount: number
  oldAmount?: number
  cents: PriceCents | `${PriceCents}`
  currency: string
  period?: string
  mention?: string
}

/** Plain text of the whole price (label, old amount, amount), used as the default accessible name. */
export function getPriceLabel({
  label,
  amount,
  oldAmount,
  cents,
  currency,
  period,
  mention,
}: PriceLabelOptions): string {
  const old =
    oldAmount === undefined
      ? undefined
      : getPriceText({
          parts: getPriceParts(oldAmount, cents),
          currency,
          period,
        })
  const current = getPriceText({
    parts: getPriceParts(amount, cents),
    currency,
    period,
    mention,
  })
  return [label, old, current].filter(Boolean).join(" ")
}
