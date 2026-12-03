import { fireEvent, render, screen } from "@testing-library/react-native"

import { theme } from "../../constants/theme"
import { TextColor } from "../text/text.types"
import { Price } from "./price.native"
import { PriceCents, PriceSize, PriceVariant } from "./price.types"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("Price native", () => {
  it("renders the amount and the cents with an accessible text", async () => {
    await render(<Price amount={24.99} testId="price" id="price-id" />)
    const price = screen.getByTestId("price")
    expect(price.props.nativeID).toBe("price-id")
    expect(price.props.accessible).toBe(true)
    expect(price.props.accessibilityLabel).toBe("24.99 €")
    expect(screen.getByText("24")).toBeTruthy()
    expect(screen.getByText("€99")).toBeTruthy()
  })

  it("builds the label from the old amount, label, period and mention", async () => {
    await render(
      <Price
        amount={24.99}
        oldAmount={30}
        label="From"
        period="month"
        mention="(1)"
        testId="price"
      />
    )
    expect(screen.getByTestId("price").props.accessibilityLabel).toBe(
      "From 30 € /month 24.99 € /month (1)"
    )
  })

  it("lets accessibilityLabel replace the generated text", async () => {
    await render(<Price amount={24.99} accessibilityLabel="24 euros 99" />)
    expect(screen.getByLabelText("24 euros 99")).toBeTruthy()
  })

  describe("cents", () => {
    it("hides the cents of a round amount in auto", async () => {
      await render(<Price amount={24} />)
      expect(screen.getByText("€")).toBeTruthy()
    })

    it("shows 00 with always", async () => {
      await render(<Price amount={24} cents={PriceCents.always} />)
      expect(screen.getByText("€00")).toBeTruthy()
    })

    it("keeps the leading zero of 01", async () => {
      await render(<Price amount={24.01} />)
      expect(screen.getByText("€01")).toBeTruthy()
    })

    it("hides the cents with never", async () => {
      await render(<Price amount={24.99} cents="never" />)
      expect(screen.getByText("€")).toBeTruthy()
    })
  })

  describe.each([PriceVariant.default, PriceVariant.inline])(
    "old amount strike in %s",
    (variant) => {
      it("draws a diagonal line once the old amount is measured", async () => {
        await render(<Price amount={24.99} oldAmount={30} variant={variant} />)
        expect(screen.queryByTestId("price-strike")).toBeNull()
        const old = screen.getByText("30")
        let node = old.parent
        while (node && !node.props.onLayout) node = node.parent
        await fireEvent(node as NonNullable<typeof node>, "layout", {
          nativeEvent: { layout: { x: 0, y: 0, width: 30, height: 40 } },
        })
        const line = flatten(screen.getByTestId("price-strike"))
        expect(line).toMatchObject({
          position: "absolute",
          height: theme.borderWidths.borderWidthSm,
          width: 50,
          backgroundColor: theme.colors.light.colorSecondary,
        })
        expect(line.transform).toEqual([
          { rotate: `${-Math.atan2(40, 30)}rad` },
        ])
        expect(flatten(old)).not.toHaveProperty("textDecorationLine")
      })
    }
  )

  it("does not draw a line without an old amount", async () => {
    await render(<Price amount={24.99} />)
    expect(screen.queryByTestId("price-strike")).toBeNull()
  })

  it("renders the label, the period and the mention", async () => {
    await render(
      <Price amount={1000} label="From" period="month" mention="(1)" />
    )
    expect(screen.getByText("From")).toBeTruthy()
    expect(screen.getByText("/month")).toBeTruthy()
    expect(screen.getByText("(1)")).toBeTruthy()
  })

  it("renders the whole inline price in one text", async () => {
    await render(
      <Price
        amount={24.99}
        period="month"
        mention="(1)"
        variant={PriceVariant.inline}
      />
    )
    const amount = screen.getByText("24")
    expect(flatten(amount)).toMatchObject({
      fontSize: theme.fonts.fontSizeXxl,
    })
    expect(flatten(screen.getByText("/month"))).toMatchObject({
      fontSize: theme.fonts.fontSizeXxl,
    })
  })

  it("keeps the period smaller than the amount in the default variant", async () => {
    await render(<Price amount={24.99} period="month" />)
    expect(flatten(screen.getByText("/month"))).toMatchObject({
      fontSize: theme.fonts.fontSizeBase,
    })
  })

  it.each([
    [PriceSize.base, theme.fonts.fontSizeBase],
    [PriceSize.xxl, theme.fonts.fontSizeXxl],
    [PriceSize.xxxxl, theme.fonts.fontSizeXxxxl],
  ])("applies the %s size", async (size, fontSize) => {
    await render(<Price amount={24.99} size={size} />)
    expect(flatten(screen.getByText("24"))).toMatchObject({ fontSize })
  })

  it("uses the secondary family from xxxl", async () => {
    await render(<Price amount={24.99} size="xxxl" />)
    expect(flatten(screen.getByText("24"))).toMatchObject({
      fontFamily: theme.fonts.fontFamilySecondary,
    })
  })

  it.each([
    [TextColor.primary, theme.colors.light.colorPrimary],
    [TextColor.brand, theme.colors.light.colorBrand],
    [TextColor.error, theme.colors.light.colorError],
  ])("applies the %s color", async (color, expected) => {
    await render(<Price amount={24.99} color={color} />)
    expect(flatten(screen.getByText("24"))).toMatchObject({ color: expected })
  })

  it("merges the style on the container", async () => {
    await render(<Price amount={24.99} testId="price" style={{ margin: 4 }} />)
    expect(flatten(screen.getByTestId("price"))).toMatchObject({ margin: 4 })
  })
})
