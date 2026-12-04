import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext.web"
import { AccordionItem } from "../item/accordionItem.web"
import { AccordionHeader } from "./accordionHeader.web"

describe("AccordionHeader web", () => {
  it("includes the open rotation and reduced-motion rules in the compiled stylesheet", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    expect(css).toMatch(
      /\.accordion-header-icon\[data-open\]\s*\{[^}]*transform:\s*rotate\(180deg\)/
    )
    expect(css).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*\.accordion-header-icon\s*\{[^}]*transition:\s*none/
    )
  })

  it("renders a decorative icon and rotates it on open and close", async () => {
    render(
      <AccordionItem>
        <AccordionHeader expandIcon={<svg data-testid="icon" />}>
          Details
        </AccordionHeader>
      </AccordionItem>
    )
    const icon = screen.getByTestId("icon").parentElement!
    const button = screen.getByRole("button", { name: "Details" })
    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon).toHaveClass("accordion-header-icon")
    expect(icon).not.toHaveAttribute("data-open")
    fireEvent.click(button)
    await waitFor(() => expect(icon).toHaveAttribute("data-open", "true"))
    fireEvent.click(button)
    await waitFor(() => expect(icon).not.toHaveAttribute("data-open"))
  })

  it("omits the icon wrapper when no icon is provided", () => {
    render(
      <AccordionItem>
        <AccordionHeader>Details</AccordionHeader>
      </AccordionItem>
    )
    expect(
      screen
        .getByRole("button", { name: "Details" })
        .querySelector(".accordion-header-icon")
    ).toBeNull()
  })

  it("hashes the icon class and keeps disabled items closed", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <AccordionItem disabled>
          <AccordionHeader expandIcon={<svg data-testid="icon" />}>
            Details
          </AccordionHeader>
        </AccordionItem>
      </TrilogyContextProvider>
    )
    const icon = screen.getByTestId("icon").parentElement!
    expect(icon).toHaveClass("accordion-header-icon_test")
    fireEvent.click(screen.getByRole("button", { name: "Details" }))
    expect(icon).not.toHaveAttribute("data-open")
  })

  it("supports keyboard activation and accessible naming", async () => {
    render(
      <AccordionItem>
        <AccordionHeader accessibilityLabel="Details">Label</AccordionHeader>
      </AccordionItem>
    )
    const button = screen.getByRole("button", { name: "Details" })
    expect(button.tagName).toBe("SUMMARY")
    fireEvent.keyDown(button, { key: "Enter" })
    await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"))
  })
})
