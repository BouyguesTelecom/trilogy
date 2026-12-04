import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputGroupAddOn } from "../addon/inputGroupAddOn.web"
import { Input } from "../input.web"
import { InputGroup } from "./inputGroup.web"

describe("InputGroup web", () => {
  it("composes prefix, input and suffix in order", () => {
    render(
      <InputGroup testId="group">
        <InputGroupAddOn>€</InputGroupAddOn>
        <Input accessibilityLabel="Amount" />
        <InputGroupAddOn>EUR</InputGroupAddOn>
      </InputGroup>
    )
    const group = screen.getByTestId("group")
    expect(group).toHaveClass("input-group")
    expect(
      Array.from(group.children).map((child) => child.textContent)
    ).toEqual(["€", "", "EUR"])
    expect(screen.getByRole("textbox")).toHaveClass("input--grouped")
  })
})
