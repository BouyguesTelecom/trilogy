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

it.each([
  ["top", "-4px", "0px"],
  ["right", "0px", "4px"],
  ["bottom", "4px", "0px"],
  ["left", "0px", "-4px"],
] as const)(
  "opens the %s placement from the trigger edge with a CSS transform",
  (placement, top, left) => {
    render(
      <Popover defaultOpen placement={placement}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent style={{ opacity: 0.5 }}>Details</PopoverContent>
      </Popover>
    )
    const panel = screen.getByRole("dialog")
    expect(panel).toHaveClass(
      "popover-content",
      `popover-content--${placement}`
    )
    expect(panel).toHaveAttribute("data-placement", placement)
    expect(panel.style.position).toBe("absolute")
    expect(panel.style.top).toBe(top)
    expect(panel.style.left).toBe(left)
    expect(panel).toHaveStyle({ opacity: "0.5" })
  }
)

it("renders in a portal on document.body, outside the popover root", () => {
  render(
    <Popover defaultOpen testId="root">
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>Details</PopoverContent>
    </Popover>
  )
  const panel = screen.getByRole("dialog")
  expect(screen.getByTestId("root")).not.toContainElement(panel)
  expect(document.body).toContainElement(panel)
})

it("hashes the placement modifier class", () => {
  render(
    <TrilogyContextProvider mangled hash="x">
      <Popover defaultOpen placement="top">
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Details</PopoverContent>
      </Popover>
    </TrilogyContextProvider>
  )
  expect(screen.getByRole("dialog")).toHaveClass(
    "popover-content_x",
    "popover-content--top_x"
  )
})

it("keeps the automatic placement without a placement prop", () => {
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
