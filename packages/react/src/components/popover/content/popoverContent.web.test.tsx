import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Popover } from "../popover.web"
import { PopoverContent } from "./popoverContent.web"

it("renders nothing while closed", () => {
  render(
    <Popover>
      <PopoverContent testId="panel">Details</PopoverContent>
    </Popover>
  )
  expect(screen.queryByTestId("panel")).toBeNull()
})

it("shows a dialog panel with its placement when open", () => {
  render(
    <Popover defaultOpen>
      <PopoverContent testId="panel">Details</PopoverContent>
    </Popover>
  )
  const panel = screen.getByRole("dialog")
  expect(panel).toHaveClass("popover-content")
  expect(panel).toHaveAttribute("data-placement")
  expect(panel).toHaveStyle({ position: "absolute" })
})
