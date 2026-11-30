import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DropdownGroup } from "./dropdownGroup.web"

it("groups its children and forwards common props", () => {
  render(
    <DropdownGroup
      id="group"
      testId="group"
      className="extra"
      style={{ opacity: 0.5 }}
    >
      Content
    </DropdownGroup>
  )
  expect(screen.getByRole("group")).toHaveAttribute("id", "group")
  expect(screen.getByTestId("group")).toHaveClass("extra")
  expect(screen.getByTestId("group")).toHaveStyle({ opacity: "0.5" })
})
