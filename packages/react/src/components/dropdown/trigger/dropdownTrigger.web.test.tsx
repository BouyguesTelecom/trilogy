import type { ReactElement } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { Button } from "../../button/button.web"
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

it("supports opaque children that cannot be cloned", () => {
  const opaque = {
    $$typeof: Symbol.for("react.lazy"),
    _payload: {
      status: "fulfilled",
      value: <button type="button">Actions</button>,
    },
    _init: (payload: { value: unknown }) => payload.value,
  } as unknown as ReactElement
  render(
    <Dropdown>
      <DropdownTrigger>{opaque}</DropdownTrigger>
    </Dropdown>
  )
  const trigger = screen.getByRole("button")
  expect(trigger).toHaveAttribute("aria-haspopup", "menu")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
})

it("toggles with a Trilogy Button that stops click propagation", () => {
  render(
    <Dropdown>
      <DropdownTrigger>
        <Button>Actions</Button>
      </DropdownTrigger>
    </Dropdown>
  )
  const trigger = screen.getByRole("button")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "false")
})

it("does not toggle from a disabled trigger", () => {
  render(
    <Dropdown>
      <DropdownTrigger>
        <Button disabled>Actions</Button>
      </DropdownTrigger>
    </Dropdown>
  )
  const trigger = screen.getByRole("button")
  fireEvent.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "false")
})
