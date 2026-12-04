import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { Breadcrumb } from "./breadcrumb.web"
import { BreadcrumbItem } from "./item/breadcrumbItem.web"

describe("Breadcrumb web", () => {
  it("uses the provided navigation label", () => {
    render(
      <Breadcrumb accessibilityLabel="Fil d’Ariane">
        <BreadcrumbItem active>Accueil</BreadcrumbItem>
      </Breadcrumb>
    )
    expect(
      screen.getByRole("navigation", { name: "Fil d’Ariane" })
    ).toBeTruthy()
  })
  it("renders an ordered navigation, separators and forwarded props", () => {
    const ref = createRef<HTMLElement>()
    const { container } = render(
      <Breadcrumb
        ref={ref}
        id="path"
        testId="path"
        className="extra"
        style={{ opacity: 0.5 }}
      >
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbItem active>Here</BreadcrumbItem>
      </Breadcrumb>
    )
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" })
    expect(ref.current).toBe(nav)
    expect(nav).toHaveAttribute("id", "path")
    expect(nav).toHaveClass("breadcrumb", "extra")
    expect(nav).toHaveStyle({ opacity: "0.5" })
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(
      container.querySelectorAll(".breadcrumb-separator[aria-hidden=true]")
    ).toHaveLength(1)
    expect(nav).toHaveTextContent("Home›Here")
  })
  it("omits separators for empty or single content", () => {
    const { container, rerender } = render(<Breadcrumb />)
    expect(container.querySelector(".breadcrumb-separator")).toBeNull()
    rerender(
      <Breadcrumb>
        <BreadcrumbItem>Only</BreadcrumbItem>
      </Breadcrumb>
    )
    expect(container.querySelector(".breadcrumb-separator")).toBeNull()
  })
  it("renders the default separator between each pair of items", () => {
    render(
      <Breadcrumb>
        <BreadcrumbItem>One</BreadcrumbItem>
        <BreadcrumbItem>Two</BreadcrumbItem>
        <BreadcrumbItem>Three</BreadcrumbItem>
      </Breadcrumb>
    )
    expect(screen.getAllByText("›")).toHaveLength(2)
  })
  it("accepts a custom icon or no separator", () => {
    const { container, rerender } = render(
      <Breadcrumb separator={<svg data-testid="custom" />}>
        <BreadcrumbItem>One</BreadcrumbItem>
        <BreadcrumbItem>Two</BreadcrumbItem>
      </Breadcrumb>
    )
    expect(screen.getByTestId("custom").parentElement).toHaveAttribute(
      "aria-hidden",
      "true"
    )
    rerender(
      <Breadcrumb separator={null}>
        <BreadcrumbItem>One</BreadcrumbItem>
        <BreadcrumbItem>Two</BreadcrumbItem>
      </Breadcrumb>
    )
    expect(container.querySelector(".breadcrumb-separator")).toBeNull()
  })
  it("hashes structural classes", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <Breadcrumb testId="nav">
          <BreadcrumbItem>One</BreadcrumbItem>
          <BreadcrumbItem>Two</BreadcrumbItem>
        </Breadcrumb>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("nav")).toHaveClass("breadcrumb_test")
    expect(screen.getByRole("list")).toHaveClass("breadcrumb-list_test")
    expect(screen.getByText("›")).toHaveClass("breadcrumb-separator_test")
  })
})
