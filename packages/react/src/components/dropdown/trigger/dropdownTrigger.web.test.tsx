import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Dropdown } from "../dropdown.web"
import { DropdownTrigger } from "./dropdownTrigger.web"

it("clones a child element and toggles expanded state", () => {
  render(
    <Dropdown>
      <DropdownTrigger>
        <button
          type="button"
          id="trigger"
          data-testid="trigger"
          className="extra"
          style={{ opacity: 0.5 }}
        >
          Actions
        </button>
      </DropdownTrigger>
    </Dropdown>
  )
  const trigger = screen.getByRole("button")
  expect(trigger).toHaveAttribute("id", "trigger")
  expect(trigger).toHaveClass("extra")
  expect(trigger).toHaveStyle({ opacity: "0.5" })
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
})
