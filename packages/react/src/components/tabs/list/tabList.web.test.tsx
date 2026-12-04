import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Tab } from "../tab/tab.web"
import { Tabs } from "../tabs.web"
import { TabListAlign } from "./tabList.types"
import { TabList } from "./tabList.web"

const list = () => screen.getByTestId("list")
const viewport = () => list().querySelector<HTMLElement>(".tab-list-viewport")!
const previous = () =>
  list().querySelector<HTMLButtonElement>(".tab-list-arrow--previous")
const next = () =>
  list().querySelector<HTMLButtonElement>(".tab-list-arrow--next")

const renderList = (
  props: Partial<React.ComponentProps<typeof TabList>> = {}
) =>
  render(
    <Tabs>
      <TabList testId="list" {...props}>
        <Tab>One</Tab>
        <Tab>Two</Tab>
        <Tab>Three</Tab>
        <Tab>Four</Tab>
        <Tab>Five</Tab>
      </TabList>
    </Tabs>
  )

const define = (element: Element, values: Record<string, number>) =>
  Object.entries(values).forEach(([name, value]) =>
    Object.defineProperty(element, name, { configurable: true, value })
  )

/** Gives the list 300px, the tabs 600px and a 240px viewport, then lets the list measure. */
const overflow = () => {
  define(list(), { clientWidth: 300 })
  define(screen.getByRole("tablist"), { offsetWidth: 600 })
  define(viewport(), { clientWidth: 240, scrollWidth: 600, scrollLeft: 0 })
  viewport().scrollBy = vi.fn()
  fireEvent.scroll(viewport())
}

describe("TabList web", () => {
  describe("layout", () => {
    it("centers the tabs by default", () => {
      renderList()
      expect(list()).toHaveClass("tab-list", "tab-list--align-center")
    })

    it.each([TabListAlign.start, TabListAlign.center, TabListAlign.end])(
      "aligns the tabs to the %s",
      (align) => {
        renderList({ align })
        expect(list()).toHaveClass(`tab-list--align-${align}`)
      }
    )

    it("accepts the align as a string", () => {
      renderList({ align: "end" })
      expect(list()).toHaveClass("tab-list--align-end")
    })

    it("lets the tabs fill the width", () => {
      renderList({ fullWidth: true })
      expect(list()).toHaveClass("tab-list--full-width")
    })

    it("does not fill the width by default", () => {
      renderList()
      expect(list()).not.toHaveClass("tab-list--full-width")
    })
  })

  describe("color", () => {
    it("uses the primary color by default", () => {
      renderList()
      expect(list()).toHaveClass("tab-list--color-primary")
    })

    it.each([
      "primary",
      "secondary",
      "information",
      "accent",
      "success",
      "warning",
      "error",
      "brand",
      "inverse",
    ] as const)("uses the %s color", (color) => {
      renderList({ color })
      expect(list()).toHaveClass(`tab-list--color-${color}`)
    })
  })

  describe("arrows", () => {
    it("are not shown when the tabs fit", () => {
      renderList()
      define(list(), { clientWidth: 300 })
      define(screen.getByRole("tablist"), { offsetWidth: 300 })
      fireEvent.scroll(viewport())
      expect(previous()).toBeNull()
      expect(next()).toBeNull()
      expect(list()).not.toHaveClass("tab-list--overflow")
    })

    it("appear on both sides when the tabs do not fit", () => {
      renderList()
      overflow()
      expect(list()).toHaveClass("tab-list--overflow")
      expect(previous()).toBeInTheDocument()
      expect(next()).toBeInTheDocument()
    })

    it("are hidden from assistive technologies and the tab sequence", () => {
      renderList()
      overflow()
      for (const arrow of [previous()!, next()!]) {
        expect(arrow).toHaveAttribute("aria-hidden", "true")
        expect(arrow).toHaveAttribute("tabindex", "-1")
      }
    })

    it("disable the arrow of the edge that is reached", () => {
      renderList()
      overflow()
      expect(previous()).toBeDisabled()
      expect(next()).toBeEnabled()
      define(viewport(), { scrollLeft: 360 })
      fireEvent.scroll(viewport())
      expect(previous()).toBeEnabled()
      expect(next()).toBeDisabled()
    })

    it("scroll the tabs by most of the visible width", () => {
      renderList()
      overflow()
      fireEvent.click(next()!)
      expect(viewport().scrollBy).toHaveBeenCalledWith({
        left: 180,
        behavior: "smooth",
      })
      define(viewport(), { scrollLeft: 360 })
      fireEvent.scroll(viewport())
      fireEvent.click(previous()!)
      expect(viewport().scrollBy).toHaveBeenLastCalledWith({
        left: -180,
        behavior: "smooth",
      })
    })

    it("show < and > by default", () => {
      renderList()
      overflow()
      expect(previous()).toHaveTextContent("<")
      expect(next()).toHaveTextContent(">")
    })

    it("show a custom content", () => {
      renderList({
        previousIcon: <span data-testid="before">before</span>,
        nextIcon: <span data-testid="after">after</span>,
      })
      overflow()
      expect(previous()).toContainElement(screen.getByTestId("before"))
      expect(next()).toContainElement(screen.getByTestId("after"))
    })

    it("keep the tabs in a viewport that is cut before them", () => {
      renderList()
      overflow()
      expect(list().children[1]).toBe(viewport())
      expect(viewport()).toContainElement(screen.getByRole("tablist"))
    })
  })

  it("names the list of tabs", () => {
    renderList({ accessibilityLabel: "Sections" })
    expect(
      screen.getByRole("tablist", { name: "Sections" })
    ).toBeInTheDocument()
  })
})
