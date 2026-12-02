import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Button } from "../../button/button.web"
import { Popover } from "../popover.web"
import { PopoverTrigger } from "./popoverTrigger.web"

it("toggles with a Trilogy Button that stops click propagation", () => {
  render(
    <Popover>
      <PopoverTrigger>
        <Button>Actions</Button>
      </PopoverTrigger>
    </Popover>
  )
  const trigger = screen.getByRole("button")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "false")
})

it("does not toggle from a disabled trigger", () => {
  render(
    <Popover>
      <PopoverTrigger>
        <Button disabled>Actions</Button>
      </PopoverTrigger>
    </Popover>
  )
  const trigger = screen.getByRole("button")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "false")
})

it("renders text children in a button", () => {
  render(
    <Popover>
      <PopoverTrigger>Open Popover</PopoverTrigger>
    </Popover>
  )
  const trigger = screen.getByRole("button", { name: "Open Popover" })
  expect(trigger).toHaveClass("popover-trigger")
  expect(trigger).toHaveAttribute("type", "button")
})

it("wraps a non-clonable element and keeps the child's own handlers", () => {
  let clicks = 0
  render(
    <Popover>
      <PopoverTrigger>
        <button type="button" onClick={() => clicks++}>
          Actions
        </button>
      </PopoverTrigger>
    </Popover>
  )
  const trigger = screen.getByRole("button")
  expect(trigger.parentElement).toHaveStyle({ display: "contents" })
  fireEvent.click(trigger)
  expect(clicks).toBe(1)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "false")
})

it("forwards its ref to the trigger element", () => {
  const ref = { current: null as HTMLElement | null }
  render(
    <Popover>
      <PopoverTrigger ref={ref}>
        <button type="button">Actions</button>
      </PopoverTrigger>
    </Popover>
  )
  expect(ref.current).toBe(screen.getByRole("button"))
})
