import { createRef } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TabList } from "../list/tabList.web"
import { Tabs } from "../tabs.web"
import { Tab } from "./tab.web"

const renderTab = (
  props: React.ComponentProps<typeof Tab> = {},
  children: React.ReactNode = "One"
) =>
  render(
    <Tabs>
      <TabList>
        <Tab testId="tab" {...props}>
          {children}
        </Tab>
        <Tab>Two</Tab>
      </TabList>
    </Tabs>
  )

describe("Tab web", () => {
  it("renders a button with the tab role and its label as name", () => {
    renderTab()
    const tab = screen.getByRole("tab", { name: "One" })
    expect(tab.tagName.toLowerCase()).toBe("button")
    expect(tab).toHaveAttribute("type", "button")
    expect(tab).toHaveClass("tab")
  })

  it("keeps the bold copy of the label out of the accessible name", () => {
    renderTab()
    const sizer = screen.getByTestId("tab").querySelector(".tab-label-sizer")
    expect(sizer).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByRole("tab", { name: "One" })).toBeInTheDocument()
  })

  it("stacks its children in order, keeping the elements as they are", () => {
    renderTab({}, [
      <span key="badge" data-testid="badge">
        New
      </span>,
      <svg key="icon" data-testid="icon" />,
      "One",
    ])
    const tab = screen.getByTestId("tab")
    expect(
      Array.from(tab.children).map((child) => child.tagName.toLowerCase())
    ).toEqual(["span", "svg", "span"])
    expect(tab.children[0]).toBe(screen.getByTestId("badge"))
    expect(tab.children[1]).toBe(screen.getByTestId("icon"))
    expect(tab.children[2]).toHaveClass("tab-label")
  })

  it("names the tab from its text only", () => {
    renderTab({}, [<svg key="i" />, "One"])
    expect(screen.getByRole("tab", { name: "One" })).toBeInTheDocument()
  })

  it("uses accessibilityLabel as name when the content has no text", () => {
    renderTab({ accessibilityLabel: "Home" }, <svg />)
    expect(screen.getByRole("tab", { name: "Home" })).toBeInTheDocument()
  })

  it("selects its own value on click", () => {
    const onValueChange = vi.fn()
    render(
      <Tabs onValueChange={onValueChange}>
        <TabList>
          <Tab value="a">A</Tab>
          <Tab value="b">B</Tab>
        </TabList>
      </Tabs>
    )
    fireEvent.click(screen.getByRole("tab", { name: "B" }))
    expect(onValueChange).toHaveBeenCalledWith("b", expect.anything())
  })

  it("is disabled by its own disabled prop", () => {
    renderTab({ disabled: true })
    expect(screen.getByRole("tab", { name: "One" })).toBeDisabled()
  })

  it("forwards ref, className, style and testId", () => {
    const ref = createRef<HTMLButtonElement>()
    renderTab({ ref, className: "custom", style: { width: 120 } })
    expect(screen.getByTestId("tab")).toBe(ref.current)
    expect(ref.current).toHaveClass("tab", "custom")
    expect(ref.current).toHaveStyle({ width: "120px" })
  })
})
