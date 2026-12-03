import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TextColor } from "../text/text.types"
import { PriceCents, PriceSize, PriceVariant } from "./price.types"
import { Price } from "./price.web"

describe("Price web", () => {
  it("crosses the old amount out with a diagonal line", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    expect(css).toMatch(
      /\.price-old::after\s*\{[^}]*linear-gradient\(\s*to top right/
    )
    expect(css).not.toMatch(/\.price-old[^{]*\{[^}]*line-through/)
  })

  it("renders the amount and the cents in the default xxl primary style", () => {
    render(<Price amount={24.99} testId="price" />)
    const price = screen.getByTestId("price")
    expect(price).toHaveClass(
      "price",
      "price--size-xxl",
      "price--color-primary"
    )
    expect(price).not.toHaveClass("price--inline")
    expect(price.querySelector(".price-amount")).toHaveTextContent("24")
    expect(price.querySelector(".price-cents")).toHaveTextContent("€99")
  })

  it("exposes the whole price as text and hides the visual parts", () => {
    render(
      <Price
        amount={24.99}
        oldAmount={30}
        label="From"
        period="month"
        mention="(1)"
        testId="price"
      />
    )
    const price = screen.getByTestId("price")
    expect(price.querySelector(".price-text")).toHaveTextContent(
      "From 30 € /month 24.99 € /month (1)"
    )
    expect(price.querySelector(".price-visual")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("lets accessibilityLabel replace the generated text", () => {
    render(
      <Price amount={24.99} accessibilityLabel="24 euros 99" testId="price" />
    )
    expect(screen.getByText("24 euros 99")).toHaveClass("price-text")
  })

  describe("cents", () => {
    it("hides the cents of a round amount in auto", () => {
      render(<Price amount={24} testId="price" />)
      expect(
        screen.getByTestId("price").querySelector(".price-cents")
      ).toHaveTextContent(/^€$/)
    })

    it("shows 00 with always", () => {
      render(<Price amount={24} cents={PriceCents.always} testId="price" />)
      expect(
        screen.getByTestId("price").querySelector(".price-cents")
      ).toHaveTextContent("€00")
    })

    it("keeps the leading zero of 01", () => {
      render(<Price amount={24.01} testId="price" />)
      expect(
        screen.getByTestId("price").querySelector(".price-cents")
      ).toHaveTextContent("€01")
    })

    it("hides the cents with never", () => {
      render(<Price amount={24.99} cents="never" testId="price" />)
      expect(
        screen.getByTestId("price").querySelector(".price-cents")
      ).toHaveTextContent(/^€$/)
    })
  })

  it("strikes the old amount through before the amount", () => {
    render(<Price amount={24.99} oldAmount={30} testId="price" />)
    const old = screen.getByTestId("price").querySelector("del")
    expect(old).toHaveClass("price-old")
    expect(old?.querySelector(".price-amount")).toHaveTextContent("30")
    expect(old?.nextElementSibling).toHaveClass("price-current")
  })

  it("does not render the old amount, label, period and mention by default", () => {
    render(<Price amount={24.99} testId="price" />)
    const price = screen.getByTestId("price")
    expect(price.querySelector("del")).toBeNull()
    expect(price.querySelector(".price-label")).toBeNull()
    expect(price.querySelector(".price-period")).toBeNull()
    expect(price.querySelector(".price-mention")).toBeNull()
  })

  it("renders the label, the period and the mention", () => {
    render(
      <Price
        amount={1000}
        label="From"
        period="month"
        mention="(1)"
        testId="price"
      />
    )
    const price = screen.getByTestId("price")
    expect(price.querySelector(".price-label")).toHaveTextContent("From")
    expect(price.querySelector(".price-period")).toHaveTextContent("/month")
    expect(price.querySelector(".price-mention")).toHaveTextContent("(1)")
  })

  it("uses a custom currency", () => {
    render(<Price amount={24.99} currency="$" testId="price" />)
    expect(
      screen.getByTestId("price").querySelector(".price-cents")
    ).toHaveTextContent("$99")
  })

  it("applies the inline variant", () => {
    render(
      <Price amount={24.99} variant={PriceVariant.inline} testId="price" />
    )
    expect(screen.getByTestId("price")).toHaveClass("price--inline")
  })

  it.each(Object.values(PriceSize))("applies the %s size", (size) => {
    render(<Price amount={24.99} size={size} testId="price" />)
    expect(screen.getByTestId("price")).toHaveClass(`price--size-${size}`)
  })

  it.each(Object.values(TextColor))("applies the %s color", (color) => {
    render(<Price amount={24.99} color={color} testId="price" />)
    expect(screen.getByTestId("price")).toHaveClass(`price--color-${color}`)
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Price
        ref={ref}
        amount={24.99}
        id="price-id"
        className="custom"
        style={{ margin: 4 }}
        testId="price"
      />
    )
    const price = screen.getByTestId("price")
    expect(ref.current).toBe(price)
    expect(price).toHaveAttribute("id", "price-id")
    expect(price).toHaveClass("custom")
    expect(price).toHaveStyle({ margin: "4px" })
  })
})
