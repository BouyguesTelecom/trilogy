import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext.web"
import { Popover } from "../popover.web"
import { PopoverTrigger } from "../trigger/popoverTrigger.web"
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

it.each(["top", "right", "bottom", "left"] as const)(
  "anchors the %s direction in CSS without inline positioning",
  (direction) => {
    render(
      <Popover defaultOpen direction={direction}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent style={{ opacity: 0.5 }}>Details</PopoverContent>
      </Popover>
    )
    const panel = screen.getByRole("dialog")
    expect(panel).toHaveClass(
      "popover-content",
      `popover-content--${direction}`
    )
    expect(panel).toHaveAttribute("data-placement", direction)
    expect(panel.style.top).toBe("")
    expect(panel.style.left).toBe("")
    expect(panel).toHaveStyle({ opacity: "0.5" })
  }
)

it("hashes the direction modifier class", () => {
  render(
    <TrilogyContextProvider mangled hash="x">
      <Popover defaultOpen direction="top">
        <PopoverContent>Details</PopoverContent>
      </Popover>
    </TrilogyContextProvider>
  )
  expect(screen.getByRole("dialog")).toHaveClass(
    "popover-content_x",
    "popover-content--top_x"
  )
})

it("keeps the automatic placement without a direction", () => {
  render(
    <Popover defaultOpen>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>Details</PopoverContent>
    </Popover>
  )
  const panel = screen.getByRole("dialog")
  expect(panel).toHaveAttribute("data-placement", "below")
  expect(panel.className).not.toContain("--")
})
