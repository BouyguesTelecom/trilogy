import { createRequire } from "node:module"
import { resolve } from "node:path"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Dropdown } from "./dropdown.web"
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
          <DropdownItem onSelect={select}>Edit</DropdownItem>
          <DropdownItem disabled>Disabled</DropdownItem>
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
    expect(select).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(trigger).toHaveFocus()
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, expect.anything()],
    ])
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
    expect(change).toHaveBeenCalledWith(true, expect.anything())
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
  it("does not dismiss on pointer presses inside the dropdown", () => {
    render(
      <Dropdown defaultOpen>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Inside</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )

    fireEvent.pointerDown(screen.getByRole("menuitem", { name: "Inside" }))
    expect(screen.getByRole("menu")).toBeInTheDocument()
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
      const menu = getComputedStyle(document.querySelector(".dropdown-menu")!)
      const item = getComputedStyle(document.querySelector(".dropdown-item")!)

      expect(dropdown.position).toBe("relative")
      expect(dropdown.width).not.toBe("100%")
      expect(menu.position).toBe("absolute")
      expect(menu.flexDirection).toBe("column")
      expect(item.width).toBe("100%")
    } finally {
      stylesheet.remove()
    }
  })
  it("opens above near the bottom and stays within the right viewport edge", () => {
    const originalHeight = window.innerHeight
    const originalWidth = window.innerWidth
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 400,
    })
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: 1024,
    })

    const rect = (
      top: number,
      bottom: number,
      left: number,
      width: number
    ) => ({
      top,
      bottom,
      left,
      right: left + width,
      width,
      height: bottom - top,
      x: left,
      y: top,
      toJSON: () => ({}),
    })
    const getRect = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function (this: HTMLElement) {
        if (this.matches(".dropdown")) return rect(300, 340, 900, 40)
        if (this.matches('[aria-haspopup="menu"]'))
          return rect(300, 340, 900, 40)
        if (this.matches('[role="menu"]')) return rect(0, 300, 0, 200)
        return rect(0, 0, 0, 0)
      })

    render(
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
      const menu = screen.getByRole("menu")
      Object.defineProperty(menu, "scrollHeight", {
        configurable: true,
        value: 600,
      })
      Object.defineProperty(menu, "scrollWidth", {
        configurable: true,
        value: 1200,
      })
      act(() => window.dispatchEvent(new Event("resize")))

      expect(menu).toHaveAttribute("data-placement", "above")
      expect(menu.style.position).toBe("absolute")
      expect(menu.style.top).toBe("10px")
      expect(menu.style.left).toBe("10px")
      expect(menu.style.width).toBe("1004px")
      expect(Number.parseFloat(menu.style.width)).toBeLessThanOrEqual(
        window.innerWidth - 20
      )
      expect(menu.style.maxHeight).toBe("286px")
      expect(menu.style.overflowY).toBe("auto")
    } finally {
      getRect.mockRestore()
      Object.defineProperty(window, "innerHeight", {
        configurable: true,
        value: originalHeight,
      })
      Object.defineProperty(window, "innerWidth", {
        configurable: true,
        value: originalWidth,
      })
    }
  })
  it("locks page scrolling by default and restores it when closed", () => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "auto"

    const { rerender } = render(
      <Dropdown defaultOpen>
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
      <Dropdown open={false}>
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
      <Dropdown defaultOpen scrollLock={false}>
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
  it("keeps page scrolling locked until every open Dropdown releases it", () => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "auto"
    const { rerender } = render(
      <>
        <Dropdown open>
          <DropdownTrigger>
            <button type="button">First</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>First action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
        <Dropdown open>
          <DropdownTrigger>
            <button type="button">Second</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Second action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </>
    )
    expect(document.body.style.overflow).toBe("hidden")

    rerender(
      <>
        <Dropdown open={false}>
          <DropdownTrigger>
            <button type="button">First</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>First action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
        <Dropdown open>
          <DropdownTrigger>
            <button type="button">Second</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Second action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </>
    )
    expect(document.body.style.overflow).toBe("hidden")

    rerender(
      <>
        <Dropdown open={false}>
          <DropdownTrigger>
            <button type="button">First</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>First action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
        <Dropdown open={false}>
          <DropdownTrigger>
            <button type="button">Second</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>Second action</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </>
    )
    expect(document.body.style.overflow).toBe("auto")
    document.body.style.overflow = previous
  })

  it("renders the menu in a portal on document.body and keeps it open on inside presses", () => {
    render(
      <Dropdown testId="root">
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>One</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    fireEvent.click(screen.getByRole("button", { name: "Actions" }))
    const menu = screen.getByRole("menu")
    expect(screen.getByTestId("root")).not.toContainElement(menu)
    expect(menu.parentElement?.parentElement).toBe(document.body)
    fireEvent.pointerDown(menu)
    expect(screen.getByRole("menu")).toBeInTheDocument()
    fireEvent.pointerDown(document.body)
    expect(screen.queryByRole("menu")).toBeNull()
  })

  it("closes on Escape and Tab and returns the focus to the trigger", () => {
    render(
      <Dropdown>
        <DropdownTrigger>
          <button type="button">Actions</button>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>One</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    const trigger = screen.getByRole("button", { name: "Actions" })
    fireEvent.click(trigger)
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    expect(trigger).toHaveFocus()
    fireEvent.click(trigger)
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Tab" })
    expect(screen.queryByRole("menu")).toBeNull()
    expect(trigger).toHaveFocus()
  })

  it("forwards the theme of the trigger to the portal", () => {
    render(
      <div data-theme="dark">
        <Dropdown defaultOpen>
          <DropdownTrigger>
            <button type="button">Actions</button>
          </DropdownTrigger>
          <DropdownMenu>
            <DropdownItem>One</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    )
    expect(screen.getByRole("menu").closest("[data-theme]")).toHaveAttribute(
      "data-theme",
      "dark"
    )
  })
})
