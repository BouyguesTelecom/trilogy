import { describe, expect, it } from "vitest"

import { PriceCents } from "./price.types"
import { getPriceLabel, getPriceParts, getPriceText } from "./priceParts"

describe("getPriceParts", () => {
  it.each([
    [24.99, PriceCents.auto, { sign: "", integer: "24", cents: "99" }],
    [24, PriceCents.auto, { sign: "", integer: "24", cents: null }],
    [24, PriceCents.always, { sign: "", integer: "24", cents: "00" }],
    [24.01, PriceCents.auto, { sign: "", integer: "24", cents: "01" }],
    [24.1, PriceCents.always, { sign: "", integer: "24", cents: "10" }],
    [24.99, PriceCents.never, { sign: "", integer: "24", cents: null }],
    [1000, PriceCents.never, { sign: "", integer: "1000", cents: null }],
    [0.05, PriceCents.auto, { sign: "", integer: "0", cents: "05" }],
    [-12.5, PriceCents.auto, { sign: "-", integer: "12", cents: "50" }],
  ])("splits %s with cents %s", (amount, cents, expected) => {
    expect(getPriceParts(amount, cents)).toEqual(expected)
  })

  it("rounds to the nearest cent without floating point drift", () => {
    expect(getPriceParts(1.005, PriceCents.auto).cents).toBe("01")
    expect(getPriceParts(19.999, PriceCents.auto)).toEqual({
      sign: "",
      integer: "20",
      cents: null,
    })
  })

  it("falls back to zero for a non finite amount", () => {
    expect(getPriceParts(Number.NaN, PriceCents.always)).toEqual({
      sign: "",
      integer: "0",
      cents: "00",
    })
  })
})

describe("price texts", () => {
  it("builds the text of one price", () => {
    expect(
      getPriceText({
        parts: getPriceParts(24.99, PriceCents.auto),
        currency: "€",
        period: "month",
        mention: "(1)",
      })
    ).toBe("24.99 € /month (1)")
  })

  it("builds the whole label with the old amount", () => {
    expect(
      getPriceLabel({
        label: "From",
        amount: 24,
        oldAmount: 30.5,
        cents: PriceCents.auto,
        currency: "€",
      })
    ).toBe("From 30.50 € 24 €")
  })
})
