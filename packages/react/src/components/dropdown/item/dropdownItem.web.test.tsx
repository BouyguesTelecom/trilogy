import { createRequire } from "node:module"
import { resolve } from "node:path"
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext.web"
import { Dropdown } from "../dropdown.web"
import { DropdownMenu } from "../menu/dropdownMenu.web"
import { DropdownItem } from "./dropdownItem.web"

it("does not select a disabled item", () => {
  const select = vi.fn()
  render(
    <Dropdown defaultOpen>
      <DropdownMenu>
        <DropdownItem disabled onSelect={select} testId="item">
          Disabled
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
  fireEvent.click(screen.getByTestId("item"))
  expect(select).not.toHaveBeenCalled()
  expect(screen.getByRole("menu")).toBeInTheDocument()
})

it("hashes the item and active classes", () => {
  render(
    <TrilogyContextProvider mangled hash="x">
      <Dropdown defaultOpen>
        <DropdownMenu>
          <DropdownItem active testId="item">
            Current
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </TrilogyContextProvider>
  )
  expect(screen.getByTestId("item")).toHaveClass(
    "dropdown-item_x",
    "dropdown-item--active_x"
  )
})

it("applies active and disabled styles from compiled CSS", () => {
  const root = resolve(process.cwd(), "../styles")
  const sass = createRequire(resolve(root, "package.json"))("sass") as {
    compile: (path: string) => { css: string }
  }
  const style = document.createElement("style")
  style.textContent = sass.compile(resolve(root, "src/trilogy.scss")).css
  document.head.append(style)
  try {
    render(
      <Dropdown defaultOpen>
        <DropdownMenu>
          <DropdownItem active testId="active">
            Active
          </DropdownItem>
          <DropdownItem disabled testId="disabled">
            Disabled
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(getComputedStyle(screen.getByTestId("active")).backgroundColor).toBe(
      "rgb(247, 247, 247)"
    )
    expect(getComputedStyle(screen.getByTestId("disabled")).color).toBe(
      "rgb(98, 110, 129)"
    )
    expect(getComputedStyle(screen.getByTestId("active")).fontWeight).toBe(
      "600"
    )
    expect(getComputedStyle(screen.getByTestId("active")).padding).toBe("12px")
    expect(getComputedStyle(screen.getByTestId("active")).borderRadius).toBe(
      "8px"
    )
  } finally {
    style.remove()
  }
})

it("wraps long item labels instead of overflowing horizontally", () => {
  const stylesRoot = resolve(process.cwd(), "../styles")
  const sass = createRequire(resolve(stylesRoot, "package.json"))("sass") as {
    compile: (path: string) => { css: string }
  }
  const stylesheet = document.createElement("style")
  stylesheet.textContent = sass.compile(
    resolve(stylesRoot, "src/trilogy.scss")
  ).css
  document.head.append(stylesheet)
  try {
    render(
      <Dropdown defaultOpen>
        <DropdownMenu>
          <DropdownItem testId="long-item">
            ThisIsAnExtremelyLongUnbrokenLabelThatMustWrapInsideTheDropdownItemWithoutCausingHorizontalScrolling
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    const item = getComputedStyle(screen.getByTestId("long-item"))
    expect(item.whiteSpace).toBe("normal")
    expect(item.overflowWrap).toBe("anywhere")
    expect(item.minWidth).toBe("0px")
    expect(getComputedStyle(screen.getByRole("menu")).overflowX).toBe("hidden")
  } finally {
    stylesheet.remove()
  }
})
