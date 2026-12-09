import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext"
import { AccordionItem } from "../item/accordionItem.web"
import { AccordionHeader } from "./accordionHeader.web"

describe("AccordionHeader web", () => {
  it("renders a decorative expand icon inside the header", () => {
    render(
      <AccordionItem>
        <AccordionHeader>Details</AccordionHeader>
      </AccordionItem>
    )
    const icon = screen
      .getByRole("button", { name: "Details" })
      .querySelector(".icon")!
    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon.querySelector("i.accordion-expand-icon")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("hashes the icon classes", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <AccordionItem>
          <AccordionHeader>Details</AccordionHeader>
        </AccordionItem>
      </TrilogyContextProvider>
    )
    const icon = screen
      .getByRole("button", { name: "Details" })
      .querySelector(".icon_test")!
    expect(icon.querySelector(".accordion-expand-icon_test")).not.toBeNull()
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
