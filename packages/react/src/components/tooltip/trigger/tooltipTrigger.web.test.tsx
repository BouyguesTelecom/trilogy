import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Button } from "../../button/button.web"
import { Tooltip } from "../tooltip.web"
import { TooltipTrigger } from "./tooltipTrigger.web"

it("renders text in a focusable element", () => {
  render(
    <Tooltip>
      <TooltipTrigger>Hover me</TooltipTrigger>
    </Tooltip>
  )
  const trigger = screen.getByText("Hover me")
  expect(trigger).toHaveClass("tooltip-trigger")
  expect(trigger).toHaveAttribute("tabindex", "0")
})

it("wraps an element in a display: contents span and keeps it interactive", () => {
  render(
    <Tooltip testId="tooltip">
      <TooltipTrigger>
        <Button>Action</Button>
      </TooltipTrigger>
    </Tooltip>
  )
  const button = screen.getByRole("button", { name: "Action" })
  expect(button.parentElement).toHaveStyle({ display: "contents" })
  fireEvent.mouseEnter(screen.getByTestId("tooltip"))
  expect(button).toBeInTheDocument()
})

it("forwards its ref to the trigger element", () => {
  const ref = { current: null as HTMLElement | null }
  render(
    <Tooltip>
      <TooltipTrigger ref={ref}>
        <button type="button">Action</button>
      </TooltipTrigger>
    </Tooltip>
  )
  expect(ref.current).toBe(screen.getByRole("button"))
})
