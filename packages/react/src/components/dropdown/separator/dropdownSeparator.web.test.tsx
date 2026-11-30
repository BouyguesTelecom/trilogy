import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DropdownSeparator } from "./dropdownSeparator.web"

it("renders a separator and forwards common props", () => {
  render(
    <DropdownSeparator
      id="divider"
      testId="divider"
      className="extra"
      style={{ opacity: 0.5 }}
    />
  )
  expect(screen.getByRole("separator")).toHaveAttribute("id", "divider")
  expect(screen.getByTestId("divider")).toHaveClass("extra")
  expect(screen.getByTestId("divider")).toHaveStyle({ opacity: "0.5" })
})
