import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TextColor, TextSize } from "../text/text.types"
import { Link } from "./link.web"

describe("Link web", () => {
  it("keeps an icon inline with the text despite the global reset", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    expect(css).toMatch(
      /\.link svg,\s*\.link img\s*\{[^}]*display:\s*inline-block[^}]*height:\s*1em/
    )
  })

  it("renders an anchor with the primary style and no size by default", () => {
    render(<Link href="/docs">Docs</Link>)
    const link = screen.getByRole("link", { name: "Docs" })
    expect(link.tagName).toBe("A")
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveClass("link")
    expect(link.className).not.toMatch(/link--size|link--color/)
    expect(link).not.toHaveAttribute("target")
  })

  it.each(Object.values(TextSize))("applies the %s size", (size) => {
    render(
      <Link href="/" size={size}>
        Docs
      </Link>
    )
    expect(screen.getByRole("link")).toHaveClass(`link--size-${size}`)
  })

  it.each(Object.values(TextColor))("applies the %s color", (color) => {
    render(
      <Link href="/" color={color}>
        Docs
      </Link>
    )
    expect(screen.getByRole("link")).toHaveClass(`link--color-${color}`)
  })

  it("accepts enum values as JSX string literals", () => {
    render(
      <Link href="/" size="lg" color="brand">
        Docs
      </Link>
    )
    expect(screen.getByRole("link")).toHaveClass(
      "link--size-lg",
      "link--color-brand"
    )
  })

  it("opens a new tab safely with blank", () => {
    render(
      <Link href="https://example.com" blank>
        Site
      </Link>
    )
    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noopener noreferrer")
  })

  it("uses to as href without a router and hands it to routerLink otherwise", () => {
    const Router = ({
      to,
      children,
      ...rest
    }: {
      to?: string
      children?: React.ReactNode
    }) => (
      <span {...rest} data-testid="router" data-to={to}>
        {children}
      </span>
    )
    const { rerender } = render(<Link to="/home">Home</Link>)
    expect(screen.getByRole("link")).toHaveAttribute("href", "/home")
    rerender(
      <Link to="/home" routerLink={Router}>
        Home
      </Link>
    )
    const router = screen.getByTestId("router")
    expect(router).toHaveAttribute("data-to", "/home")
    expect(router).not.toHaveAttribute("href")
  })

  it("passes the click event and lets the consumer cancel the navigation", async () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault()
    )
    render(
      <Link href="/docs" onClick={onClick} testId="link">
        Docs
      </Link>
    )
    const link = screen.getByTestId("link")
    const notPrevented = fireEvent.click(link)
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(notPrevented).toBe(false)
  })

  it("sits inside a text and keeps an icon next to the label", () => {
    render(
      <p>
        Read the{" "}
        <Link href="/docs">
          <svg data-testid="icon" />
          documentation
        </Link>{" "}
        first.
      </p>
    )
    const link = screen.getByRole("link", { name: "documentation" })
    expect(link.parentElement?.tagName).toBe("P")
    expect(link).toContainElement(screen.getByTestId("icon"))
  })

  it("is keyboard operable without destination when it has an onClick", async () => {
    const onClick = vi.fn()
    render(<Link onClick={onClick}>Action</Link>)
    const link = screen.getByRole("link", { name: "Action" })
    expect(link).toHaveAttribute("tabindex", "0")
    link.focus()
    await userEvent.keyboard("{Enter}")
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("is not exposed as a link without destination or handler", () => {
    render(<Link testId="plain">Plain</Link>)
    expect(screen.queryByRole("link")).toBeNull()
  })

  it("names an icon-only link and forwards common props", () => {
    const ref = createRef<HTMLAnchorElement>()
    render(
      <Link
        ref={ref}
        href="/"
        accessibilityLabel="Home"
        id="home"
        className="extra"
        style={{ opacity: 0.5 }}
      >
        <svg />
      </Link>
    )
    const link = screen.getByRole("link", { name: "Home" })
    expect(link).toHaveAttribute("id", "home")
    expect(link).toHaveClass("link", "extra")
    expect(link).toHaveStyle({ opacity: "0.5" })
    expect(ref.current).toBe(link)
  })
})
