import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef, type ReactNode } from "react"
import { render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it } from "vitest"

import { BreadcrumbItem } from "./breadcrumbItem.web"

describe("BreadcrumbItem web", () => {
  it("renders an anchor with its href and forwards props", () => {
    const ref = createRef<HTMLElement>()
    render(
      <BreadcrumbItem
        ref={ref}
        href="/catalog"
        id="item"
        testId="item"
        className="extra"
        style={{ opacity: 0.5 }}
      >
        Catalog
      </BreadcrumbItem>
    )
    const link = screen.getByRole("link", { name: "Catalog" })
    expect(ref.current).toBe(link)
    expect(link).toHaveAttribute("href", "/catalog")
    expect(link).toHaveAttribute("id", "item")
    expect(link).toHaveClass("breadcrumb-item", "extra")
    expect(link).toHaveStyle({ opacity: "0.5" })
  })
  it("marks an active link as the current page and also supports plain text", () => {
    const { rerender } = render(
      <BreadcrumbItem active href="/here">
        Here
      </BreadcrumbItem>
    )
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page")
    expect(screen.getByRole("link")).toHaveClass("breadcrumb-item--active")
    rerender(<BreadcrumbItem active>Here</BreadcrumbItem>)
    expect(screen.getByText("Here")).toHaveAttribute("aria-current", "page")
    expect(screen.queryByRole("link")).toBeNull()
  })
  it("passes the destination to a router link", () => {
    const Router = ({
      to,
      children,
      className,
    }: {
      to: string
      children: ReactNode
      className?: string
    }) => (
      <a href={to} className={className}>
        {children}
      </a>
    )
    render(
      <BreadcrumbItem href="/inside" routerLink={Router}>
        Inside
      </BreadcrumbItem>
    )
    expect(screen.getByRole("link")).toHaveAttribute("href", "/inside")
    expect(screen.getByRole("link")).toHaveClass("breadcrumb-item")
  })
})

describe("BreadcrumbItem compiled CSS", () => {
  let stylesheet: HTMLStyleElement
  beforeEach(() => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    stylesheet = document.createElement("style")
    stylesheet.textContent = sass.compile(
      resolve(stylesRoot, "src/trilogy.scss")
    ).css
    document.head.append(stylesheet)
  })
  afterEach(() => stylesheet.remove())
  it("underlines normal items and does not underline active items", () => {
    render(
      <>
        <BreadcrumbItem testId="normal" href="/">
          Home
        </BreadcrumbItem>
        <BreadcrumbItem testId="current" active>
          Here
        </BreadcrumbItem>
      </>
    )
    expect(
      getComputedStyle(screen.getByTestId("normal")).textDecoration
    ).toContain("underline")
    expect(getComputedStyle(screen.getByTestId("current")).textDecoration).toBe(
      "none"
    )
  })
})
