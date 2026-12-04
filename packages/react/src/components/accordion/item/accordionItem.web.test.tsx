/// <reference types="node" />

import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext.web"
import { AccordionBody } from "../body/accordionBody.web"
import { AccordionHeader } from "../header/accordionHeader.web"
import { AccordionItem } from "./accordionItem.web"

describe("AccordionItem web", () => {
  it("applies the compiled semantic styles for default, hover and disabled", async () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const stylesheet = document.createElement("style")
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    expect(css).toContain(".accordion-item:hover:not([data-disabled])")
    // jsdom does not update :hover from pointer events; preserve the cascade
    // while substituting a controllable selector for this computed-style test.
    stylesheet.textContent = css.replace(
      ".accordion-item:hover:not([data-disabled])",
      ".accordion-item[data-test-hover]:not([data-disabled])"
    )
    document.head.append(stylesheet)
    try {
      const { rerender } = render(
        <AccordionItem testId="item">
          <AccordionHeader>Details</AccordionHeader>
        </AccordionItem>
      )
      const item = screen.getByTestId("item")
      const header = screen.getByRole("button")
      expect(getComputedStyle(item).padding).toBe("0px")
      expect(getComputedStyle(header).padding).toBe("16px")
      expect(getComputedStyle(header).userSelect).toBe("none")
      expect(getComputedStyle(item).backgroundColor).toBe("rgb(255, 255, 255)")
      expect(getComputedStyle(item).borderColor).toBe("rgb(187, 198, 205)")
      item.setAttribute("data-test-hover", "")
      expect(getComputedStyle(item).backgroundColor).toBe("rgb(247, 247, 247)")
      rerender(
        <AccordionItem disabled testId="item">
          <AccordionHeader>Details</AccordionHeader>
        </AccordionItem>
      )
      expect(getComputedStyle(item).borderColor).toBe("rgb(98, 110, 129)")
      expect(getComputedStyle(item).backgroundColor).toBe("rgb(247, 247, 247)")
    } finally {
      stylesheet.remove()
    }
  })

  it("toggles with the keyboard while retaining body state", async () => {
    const user = userEvent.setup()
    render(
      <AccordionItem>
        <AccordionHeader>Details</AccordionHeader>
        <AccordionBody>
          <input aria-label="Saved value" />
        </AccordionBody>
      </AccordionItem>
    )
    await user.tab()
    await user.keyboard("{Enter}")
    const input = await screen.findByRole("textbox", { name: "Saved value" })
    await user.type(input, "persisted")
    await user.click(screen.getByRole("button", { name: "Details" }))
    await user.click(screen.getByRole("button", { name: "Details" }))
    expect(screen.getByRole("textbox", { name: "Saved value" })).toHaveValue(
      "persisted"
    )
    screen.getByRole("button", { name: "Details" }).focus()
    await user.keyboard(" ")
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Details" })).toHaveAttribute(
        "aria-expanded",
        "false"
      )
    )
  })

  it("forwards refs to the details and summary elements", () => {
    const itemRef = createRef<HTMLDetailsElement>()
    const headerRef = createRef<HTMLElement>()
    render(
      <AccordionItem ref={itemRef}>
        <AccordionHeader ref={headerRef}>Details</AccordionHeader>
      </AccordionItem>
    )
    expect(itemRef.current?.tagName).toBe("DETAILS")
    expect(headerRef.current?.tagName).toBe("SUMMARY")
  })

  it("hashes classes once without exposing hover in the DOM", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <AccordionItem testId="item" className="custom">
          <AccordionHeader className="trigger">Details</AccordionHeader>
        </AccordionItem>
      </TrilogyContextProvider>
    )
    const item = screen.getByTestId("item")
    const header = screen.getByRole("button")
    expect(item).toHaveClass("accordion-item_test", "custom_test")
    expect(header).toHaveClass("accordion-header_test", "trigger_test")
    expect(item).not.toHaveAttribute("data-hovered")
    expect(item.tagName).toBe("DETAILS")
    expect(header.tagName).toBe("SUMMARY")
  })

  it("opens items independently and associates header and body", async () => {
    render(
      <>
        <AccordionItem>
          <AccordionHeader>First</AccordionHeader>
          <AccordionBody testId="first">First body</AccordionBody>
        </AccordionItem>
        <AccordionItem>
          <AccordionHeader>Second</AccordionHeader>
          <AccordionBody testId="second">Second body</AccordionBody>
        </AccordionItem>
      </>
    )
    const first = screen.getByRole("button", { name: "First" })
    const second = screen.getByRole("button", { name: "Second" })
    expect(first).toHaveAttribute(
      "aria-controls",
      screen.getByTestId("first").id
    )
    expect(first).toHaveAttribute("aria-expanded", "false")
    expect(screen.getByTestId("first")).not.toBeVisible()
    fireEvent.click(first)
    fireEvent.click(second)
    await waitFor(() => {
      expect(first).toHaveAttribute("aria-expanded", "true")
      expect(second).toHaveAttribute("aria-expanded", "true")
    })
    expect(screen.getByTestId("first")).toBeVisible()
    expect(screen.getByTestId("second")).toBeVisible()
  })

  it("supports controlled state and disabled items", async () => {
    const onClick = vi.fn()
    const { rerender } = render(
      <AccordionItem open={false} onClick={onClick}>
        <AccordionHeader>Toggle</AccordionHeader>
        <AccordionBody>Body</AccordionBody>
      </AccordionItem>
    )
    fireEvent.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false")
    await waitFor(() =>
      expect(screen.getByRole("button").closest("details")).not.toHaveAttribute(
        "open"
      )
    )
    rerender(
      <AccordionItem open disabled onClick={onClick}>
        <AccordionHeader>Toggle</AccordionHeader>
        <AccordionBody>Body</AccordionBody>
      </AccordionItem>
    )
    expect(screen.getByRole("button")).toHaveAttribute("aria-disabled", "true")
    expect(screen.getByRole("button")).toHaveAttribute("tabindex", "-1")
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true")
    fireEvent.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" })
    fireEvent.keyDown(screen.getByRole("button"), { key: " " })
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("forwards the original click before the default action and allows stopping propagation", () => {
    const parentClick = vi.fn()
    const onClick = vi.fn((event) => {
      expect(event.defaultPrevented).toBe(false)
      event.stopPropagation()
    })
    render(
      <div onClick={parentClick}>
        <AccordionItem onClick={onClick}>
          <AccordionHeader>Toggle</AccordionHeader>
        </AccordionItem>
      </div>
    )
    fireEvent.click(screen.getByRole("button", { name: "Toggle" }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(parentClick).not.toHaveBeenCalled()
  })

  it("respects a cancelled click and updates the callback after rerender", async () => {
    const first = vi.fn((event) => event.preventDefault())
    const second = vi.fn()
    const { rerender } = render(
      <AccordionItem onClick={first}>
        <AccordionHeader>Toggle</AccordionHeader>
      </AccordionItem>
    )
    const button = screen.getByRole("button", { name: "Toggle" })
    fireEvent.click(button)
    expect(first).toHaveBeenCalledTimes(1)
    expect(button.closest("details")).not.toHaveAttribute("open")
    rerender(
      <AccordionItem onClick={second}>
        <AccordionHeader>Toggle</AccordionHeader>
      </AccordionItem>
    )
    fireEvent.click(button)
    expect(second).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"))
  })

  it("forwards clicks from the body without toggling the item", () => {
    const onClick = vi.fn()
    render(
      <AccordionItem defaultOpen onClick={onClick}>
        <AccordionHeader>Toggle</AccordionHeader>
        <AccordionBody>
          <button>Action</button>
        </AccordionBody>
      </AccordionItem>
    )
    fireEvent.click(screen.getByRole("button", { name: "Action" }))
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(screen.getByRole("button", { name: "Toggle" })).toHaveAttribute(
      "aria-expanded",
      "true"
    )
  })
})
