import { createRef } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { Pagination } from "./pagination.web"

describe("Pagination web", () => {
  it("renders a labelled navigation with forwarded props", () => {
    const ref = createRef<HTMLElement>()
    render(
      <Pagination
        ref={ref}
        pageCount={20}
        id="pager"
        testId="pager"
        className="extra"
        style={{ opacity: 0.5 }}
      />
    )
    const nav = screen.getByRole("navigation", { name: "Pagination" })
    expect(ref.current).toBe(nav)
    expect(nav).toHaveAttribute("id", "pager")
    expect(nav).toHaveClass("pagination", "extra")
    expect(nav).toHaveStyle({ opacity: "0.5" })
  })

  it("renders nothing without pages", () => {
    const { container } = render(<Pagination pageCount={0} />)
    expect(container).toBeEmptyDOMElement()
  })

  it("shows the first window with the first page current and previous disabled", () => {
    render(<Pagination pageCount={20} />)
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    expect(screen.getByRole("button", { name: "Page 4" })).toBeVisible()
    expect(screen.queryByRole("button", { name: "Page 5" })).toBeNull()
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Next page" })).toBeEnabled()
    expect(screen.getAllByText("…")).toHaveLength(1)
  })

  it("disables next on the last page and shows a leading ellipsis", () => {
    render(<Pagination pageCount={20} defaultPage={20} />)
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Page 17" })).toBeVisible()
    expect(screen.queryByRole("button", { name: "Page 1" })).toBeNull()
    expect(screen.getAllByText("…")).toHaveLength(1)
  })

  it("moves in uncontrolled mode and reports changes", () => {
    const change = vi.fn()
    render(<Pagination pageCount={20} defaultPage={10} onPageChange={change} />)
    fireEvent.click(screen.getByRole("button", { name: "Next page" }))
    expect(change).toHaveBeenLastCalledWith(11, expect.anything())
    expect(screen.getByRole("button", { name: "Page 11" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    fireEvent.click(screen.getByRole("button", { name: "Page 10" }))
    expect(change).toHaveBeenLastCalledWith(10, expect.anything())
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }))
    expect(change).toHaveBeenLastCalledWith(9, expect.anything())
    expect(change).toHaveBeenCalledTimes(3)
  })

  it("does not report a click on the current page", () => {
    const change = vi.fn()
    render(<Pagination pageCount={5} defaultPage={2} onPageChange={change} />)
    fireEvent.click(screen.getByRole("button", { name: "Page 2" }))
    expect(change).not.toHaveBeenCalled()
  })

  it("stays on the controlled page until it changes", () => {
    const change = vi.fn()
    const { rerender } = render(
      <Pagination pageCount={20} page={5} onPageChange={change} />
    )
    fireEvent.click(screen.getByRole("button", { name: "Next page" }))
    expect(change).toHaveBeenCalledWith(6, expect.anything())
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    rerender(<Pagination pageCount={20} page={6} onPageChange={change} />)
    expect(screen.getByRole("button", { name: "Page 6" })).toHaveAttribute(
      "aria-current",
      "page"
    )
  })

  it("keeps the first and last pages visible on demand", () => {
    render(<Pagination pageCount={20} defaultPage={10} showFirst showLast />)
    expect(screen.getByRole("button", { name: "Page 1" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Page 20" })).toBeVisible()
    expect(screen.getAllByText("…")).toHaveLength(2)
    fireEvent.click(screen.getByRole("button", { name: "Page 20" }))
    expect(screen.getByRole("button", { name: "Page 20" })).toHaveAttribute(
      "aria-current",
      "page"
    )
  })

  it("hides the first and last pages by default", () => {
    render(<Pagination pageCount={20} defaultPage={10} />)
    expect(screen.queryByRole("button", { name: "Page 1" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Page 20" })).toBeNull()
  })

  it("shows < and > by default", () => {
    render(<Pagination pageCount={20} defaultPage={10} />)
    expect(
      screen.getByRole("button", { name: "Previous page" })
    ).toHaveTextContent("<")
    expect(screen.getByRole("button", { name: "Next page" })).toHaveTextContent(
      ">"
    )
  })

  it("replaces the default previous and next content", () => {
    render(
      <Pagination
        pageCount={20}
        defaultPage={10}
        previousContent={<span>Previous</span>}
        nextContent="Next"
      />
    )
    const previous = screen.getByRole("button", { name: "Previous page" })
    const next = screen.getByRole("button", { name: "Next page" })
    expect(previous).toHaveTextContent("Previous")
    expect(previous).not.toHaveTextContent("<")
    expect(next).toHaveTextContent("Next")
    expect(next).not.toHaveTextContent(">")
  })

  it("clamps an out-of-range page", () => {
    render(<Pagination pageCount={5} page={99} />)
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page"
    )
  })

  it("renders anchors with the built destination", () => {
    const change = vi.fn()
    render(
      <Pagination
        pageCount={20}
        defaultPage={10}
        getHref={(value) => `/items?page=${value}`}
        onPageChange={change}
      />
    )
    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getByRole("link", { name: "Page 9" })).toHaveAttribute(
      "href",
      "/items?page=9"
    )
    expect(screen.getByRole("link", { name: "Previous page" })).toHaveAttribute(
      "href",
      "/items?page=9"
    )
    expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute(
      "href",
      "/items?page=11"
    )
    fireEvent.click(screen.getByRole("link", { name: "Page 11" }))
    expect(change).toHaveBeenCalledWith(11, expect.anything())
  })

  it("renders disabled arrows as inert links in link mode", () => {
    render(<Pagination pageCount={20} getHref={(value) => `/p/${value}`} />)
    const previous = screen.getByRole("link", { name: "Previous page" })
    expect(previous).toHaveAttribute("aria-disabled", "true")
    expect(previous).not.toHaveAttribute("href")
  })

  it("accepts custom labels", () => {
    render(
      <Pagination
        pageCount={5}
        label="Résultats"
        previousLabel="Précédent"
        nextLabel="Suivant"
        pageLabel={(value) => `Aller à ${value}`}
      />
    )
    expect(screen.getByRole("navigation", { name: "Résultats" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Précédent" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Suivant" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Aller à 3" })).toBeVisible()
  })

  it("hashes structural classes", () => {
    render(
      <TrilogyContextProvider mangled hash="test">
        <Pagination testId="nav" pageCount={20} />
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("nav")).toHaveClass("pagination_test")
    expect(screen.getByRole("list")).toHaveClass("pagination-list_test")
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveClass(
      "pagination-item_test",
      "pagination-item--current_test"
    )
    expect(screen.getByRole("button", { name: "Next page" })).toHaveClass(
      "pagination-arrow_test"
    )
    expect(screen.getByText("…")).toHaveClass("pagination-ellipsis_test")
  })

  it("reports the next page and the click event that requested it", () => {
    const change = vi.fn()
    render(<Pagination pageCount={20} onPageChange={change} />)
    fireEvent.click(screen.getByRole("button", { name: /next/i }))
    expect(change).toHaveBeenCalledWith(
      2,
      expect.objectContaining({ type: "click" })
    )
  })
})
