import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Dropdown } from "./dropdown.web"
import { DropdownGroup } from "./group/dropdownGroup.web"
import { DropdownItem } from "./item/dropdownItem.web"
import { DropdownMenu } from "./menu/dropdownMenu.web"
import { DropdownSeparator } from "./separator/dropdownSeparator.web"
import { DropdownTrigger } from "./trigger/dropdownTrigger.web"

describe("Dropdown web", () => {
  it("opens from the trigger, selects an enabled item and closes", () => {
    const select = vi.fn(),
      click = vi.fn(),
      change = vi.fn()
    render(
      <Dropdown onClick={click} onOpenChange={change}>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownGroup>
            <DropdownItem onSelect={select}>Edit</DropdownItem>
            <DropdownItem disabled>Disabled</DropdownItem>
          </DropdownGroup>
          <DropdownSeparator />
          <DropdownItem active>Current</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    const trigger = screen.getByRole("button", { name: "Actions" })
    expect(screen.queryByRole("menu")).toBeNull()
    fireEvent.click(trigger)
    expect(click).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("separator")).toBeInTheDocument()
    expect(screen.getByRole("menuitem", { name: "Disabled" })).toBeDisabled()
    expect(screen.getByRole("menuitem", { name: "Current" })).toHaveAttribute(
      "aria-current",
      "true"
    )
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }))
    expect(select).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveFocus()
    expect(change.mock.calls).toEqual([[true], [false]])
    expect(screen.queryByRole("menu")).toBeNull()
  })
  it("preserves controlled visibility and reports requests", () => {
    const change = vi.fn()
    const { rerender } = render(
      <Dropdown open={false} onOpenChange={change}>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    fireEvent.click(screen.getByRole("button"))
    expect(change).toHaveBeenCalledWith(true)
    expect(screen.queryByRole("menu")).toBeNull()
    rerender(
      <Dropdown open onOpenChange={change}>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(screen.getByRole("menu")).toBeInTheDocument()
  })
  it("supports arrow navigation, Escape and outside dismissal", () => {
    render(
      <Dropdown defaultOpen>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>One</DropdownItem>
          <DropdownItem disabled>Skip</DropdownItem>
          <DropdownItem>Two</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(screen.getByRole("menuitem", { name: "One" })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" })
    expect(screen.getByRole("menuitem", { name: "Two" })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" })
    expect(screen.getByRole("button", { name: "Actions" })).toHaveFocus()
    fireEvent.click(screen.getByRole("button", { name: "Actions" }))
    fireEvent.pointerDown(document.body)
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("associates the trigger with a custom menu id", () => {
    render(
      <Dropdown>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu id="my-menu">
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    const trigger = screen.getByRole("button", { name: "Actions" })
    expect(trigger).toHaveAttribute("aria-controls", "my-menu")
    fireEvent.click(trigger)
    expect(screen.getByRole("menu")).toHaveAttribute("id", "my-menu")
  })
  it("preserves focus moved by an item action", () => {
    render(
      <>
        <button type="button">Destination</button>
        <Dropdown defaultOpen>
          <DropdownTrigger>
            <button type="button">Actions</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem
              onSelect={() =>
                screen.getByRole("button", { name: "Destination" }).focus()
              }
            >
              Select
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </>
    )
    fireEvent.click(screen.getByRole("menuitem", { name: "Select" }))
    expect(screen.getByRole("button", { name: "Destination" })).toHaveFocus()
    expect(screen.queryByRole("menu")).toBeNull()
  })
  it("dismisses on a sibling pointer press instead of covering it", () => {
    render(
      <>
        <Dropdown defaultOpen>
          <DropdownTrigger>
            <button type="button">Actions</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Open</DropdownItem>
          </DropdownMenu>
        </Dropdown>
        <button type="button">Neighbor</button>
      </>
    )

    fireEvent.pointerDown(screen.getByRole("button", { name: "Neighbor" }))
    expect(screen.queryByRole("menu")).toBeNull()
  })
  it("lays out the menu vertically and keeps items full width", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const sass = createRequire(resolve(stylesRoot, "package.json"))("sass") as {
      compile: (path: string) => { css: string }
    }
    const stylesheet = document.createElement("style")
    stylesheet.textContent = sass.compile(
      resolve(stylesRoot, "src/trilogy.scss")
    ).css
    document.head.append(stylesheet)

    const { container } = render(
      <Dropdown defaultOpen>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>One</DropdownItem>
          <DropdownItem>Two</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )

    try {
      const dropdown = getComputedStyle(container.querySelector(".dropdown")!)
      const menu = getComputedStyle(container.querySelector(".dropdown-menu")!)
      const item = getComputedStyle(container.querySelector(".dropdown-item")!)

      expect(dropdown.position).toBe("relative")
      expect(dropdown.width).not.toBe("100%")
      expect(menu.position).toBe("absolute")
      expect(menu.flexDirection).toBe("column")
      expect(item.width).toBe("100%")
    } finally {
      stylesheet.remove()
    }
  })
  it("locks page scrolling only when requested", () => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "auto"

    const { rerender } = render(
      <Dropdown defaultOpen scrollLock>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(document.body.style.overflow).toBe("hidden")

    rerender(
      <Dropdown open={false} scrollLock>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(document.body.style.overflow).toBe("auto")

    rerender(
      <Dropdown defaultOpen scrollLock={undefined}>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(document.body.style.overflow).toBe("auto")
    document.body.style.overflow = previous
  })
})
