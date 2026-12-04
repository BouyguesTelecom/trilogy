import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { BadgePlacement } from "./badge.types"
import { Badge } from "./badge.web"

describe("Badge web", () => {
  it("activates by keyboard and forwards click events without stopping propagation", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event) =>
      expect(event.currentTarget).toHaveAttribute("type", "button")
    )
    const parentClick = vi.fn()
    render(
      <div onClick={parentClick}>
        <Badge label="Open" onClick={onClick} />
      </div>
    )
    await user.tab()
    const badge = screen.getByRole("button", { name: "Open" })
    expect(badge).toHaveFocus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")
    expect(onClick).toHaveBeenCalledTimes(2)
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(parentClick).toHaveBeenCalledTimes(2)
  })

  it("supports icon-only accessible names and preserves the wrapped control", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn((event) => event.stopPropagation())
    const parentClick = vi.fn()
    render(
      <div onClick={parentClick}>
        <Badge
          label={<svg aria-hidden="true" />}
          accessibilityLabel="Notifications"
          onClick={onClick}
        >
          <button>Inbox</button>
        </Badge>
      </div>
    )
    await user.click(screen.getByRole("button", { name: "Notifications" }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(parentClick).not.toHaveBeenCalled()
    await user.click(screen.getByRole("button", { name: "Inbox" }))
    expect(parentClick).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("forwards the interactive ref and uses the latest callback", async () => {
    const user = userEvent.setup()
    const ref = createRef<HTMLButtonElement>()
    const first = vi.fn()
    const second = vi.fn()
    const { rerender } = render(
      <Badge ref={ref} label="Open" onClick={first} />
    )
    expect(ref.current).toBe(screen.getByRole("button", { name: "Open" }))
    await user.click(ref.current!)
    rerender(<Badge ref={ref} label="Open" onClick={second} />)
    await user.click(ref.current!)
    expect(first).toHaveBeenCalledOnce()
    expect(second).toHaveBeenCalledOnce()
  })
  it("renders a standalone label, ref, id and style", () => {
    const ref = createRef<HTMLSpanElement>()
    const { rerender } = render(
      <Badge
        ref={ref}
        id="badge"
        testId="badge"
        label={0}
        style={{ opacity: 0.5 }}
      />
    )
    expect(screen.getByTestId("badge")).toHaveTextContent("0")
    expect(ref.current).toBe(screen.getByTestId("badge"))
    expect(ref.current).toHaveAttribute("id", "badge")
    expect(ref.current).toHaveStyle({ opacity: "0.5" })
    rerender(<Badge label={<svg data-testid="icon" />} />)
    expect(screen.getByTestId("icon")).toBeInTheDocument()
  })
  it("wraps the child and keeps the label on the badge", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Badge testId="wrapper" ref={ref} label="5">
        <button>Inbox</button>
      </Badge>
    )
    const wrapper = screen.getByTestId("wrapper")
    expect(wrapper).toHaveClass("badge-container", "badge-container--top-right")
    expect(wrapper.firstElementChild).toBe(
      screen.getByRole("button", { name: "Inbox" })
    )
    expect(ref.current).toHaveClass("badge")
    expect(ref.current).toHaveTextContent("5")
  })
  it.each(Object.values(BadgePlacement))("positions %s", (placement) => {
    render(
      <Badge testId="wrapper" label="5" placement={placement}>
        <span>Target</span>
      </Badge>
    )
    expect(screen.getByTestId("wrapper")).toHaveClass(
      `badge-container--${placement}`
    )
  })
  it("hashes classes once", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <Badge
          testId="wrapper"
          label="5"
          size="small"
          background="error"
          className="custom"
        >
          <span>Target</span>
        </Badge>
      </TrilogyContextProvider>
    )
    const wrapper = screen.getByTestId("wrapper")
    expect(wrapper).toHaveClass(
      "badge-container_test",
      "badge-container--top-right_test"
    )
    expect(wrapper.lastElementChild).toHaveClass(
      "badge_test",
      "badge--small_test",
      "bg-error_test",
      "custom_test"
    )
  })
  it("uses existing semantic background and size styles", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const style = document.createElement("style")
    style.textContent = sass.compile(
      resolve(stylesRoot, "src/trilogy.scss")
    ).css
    document.head.append(style)
    try {
      render(
        <Badge label="5" testId="badge" background="warning" size="small" />
      )
      const css = getComputedStyle(screen.getByTestId("badge"))
      expect(css.height).toBe("16px")
      expect(css.backgroundColor).toBe("rgb(246, 187, 51)")
    } finally {
      style.remove()
    }
  })
})
