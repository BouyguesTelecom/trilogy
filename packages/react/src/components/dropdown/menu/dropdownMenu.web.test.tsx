import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Dropdown } from "../dropdown.web"
import { DropdownMenu } from "./dropdownMenu.web"

it("shows its content and common props when open", () => {
  render(
    <Dropdown defaultOpen>
      <DropdownMenu
        id="menu"
        testId="menu"
        className="extra"
        style={{ opacity: 0.5 }}
      >
        Content
      </DropdownMenu>
    </Dropdown>
  )
  expect(screen.getByRole("menu")).toHaveAttribute("id", "menu")
  expect(screen.getByTestId("menu")).toHaveClass("extra")
  expect(screen.getByTestId("menu")).toHaveStyle({ opacity: "0.5" })
  expect(screen.getByText("Content")).toBeInTheDocument()
})
