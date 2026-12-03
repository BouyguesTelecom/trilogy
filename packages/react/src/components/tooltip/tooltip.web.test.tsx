import { createRef } from "react"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { TooltipContent } from "./content/tooltipContent.web"
import { Tooltip } from "./tooltip.web"
import { TooltipTrigger } from "./trigger/tooltipTrigger.web"

const renderTooltip = (props: Parameters<typeof Tooltip>[0] = {}) =>
  render(
    <Tooltip testId="tooltip" {...props}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent testId="content">Lorem ipsum</TooltipContent>
    </Tooltip>
  )

describe("Tooltip web", () => {
  it("is closed by default and opens on hover, closes on leave", () => {
    const change = vi.fn()
    renderTooltip({ onOpenChange: change })
    expect(screen.queryByRole("tooltip")).toBeNull()
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(screen.getByRole("tooltip")).toHaveTextContent("Lorem ipsum")
    fireEvent.mouseLeave(screen.getByTestId("tooltip"))
    expect(screen.queryByRole("tooltip")).toBeNull()
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, expect.anything()],
    ])
  })

  it("opens on focus and closes when focus leaves", () => {
    renderTooltip()
    fireEvent.focus(screen.getByText("Hover me"))
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    fireEvent.blur(screen.getByText("Hover me"))
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it("closes with Escape", () => {
    renderTooltip({ defaultOpen: true })
    fireEvent.keyDown(screen.getByText("Hover me"), { key: "Escape" })
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it("describes a text trigger while open", () => {
    renderTooltip()
    const trigger = screen.getByText("Hover me")
    expect(trigger).toHaveAttribute("tabindex", "0")
    expect(trigger).not.toHaveAttribute("aria-describedby")
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(trigger).toHaveAttribute(
      "aria-describedby",
      screen.getByRole("tooltip").id
    )
  })

  it("describes an element trigger while open", () => {
    render(
      <Tooltip testId="tooltip">
        <TooltipTrigger>
          <button type="button">Element</button>
        </TooltipTrigger>
        <TooltipContent>Lorem</TooltipContent>
      </Tooltip>
    )
    const trigger = screen.getByRole("button", { name: "Element" })
    expect(trigger).not.toHaveAttribute("aria-describedby")
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(trigger).toHaveAttribute(
      "aria-describedby",
      screen.getByRole("tooltip").id
    )
    fireEvent.mouseLeave(screen.getByTestId("tooltip"))
    expect(trigger).not.toHaveAttribute("aria-describedby")
  })

  it("keeps controlled visibility and reports requests", () => {
    const change = vi.fn()
    renderTooltip({ open: false, onOpenChange: change })
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(change).toHaveBeenCalledWith(true, expect.anything())
    expect(screen.queryByRole("tooltip")).toBeNull()
  })

  it("supports defaultOpen", () => {
    renderTooltip({ defaultOpen: true })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("places the content below by default and honors placement", () => {
    const { rerender } = renderTooltip({ defaultOpen: true })
    expect(screen.getByRole("tooltip")).toHaveClass("tooltip-content--bottom")
    expect(screen.getByRole("tooltip")).toHaveAttribute(
      "data-placement",
      "bottom"
    )
    for (const placement of ["top", "right", "left"] as const) {
      rerender(
        <Tooltip testId="tooltip" defaultOpen placement={placement}>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Lorem ipsum</TooltipContent>
        </Tooltip>
      )
      expect(screen.getByRole("tooltip")).toHaveClass(
        `tooltip-content--${placement}`
      )
    }
  })

  it("forwards common props and refs", () => {
    const ref = createRef<HTMLDivElement>()
    const contentRef = createRef<HTMLDivElement>()
    render(
      <Tooltip
        ref={ref}
        id="root"
        testId="tooltip"
        className="extra"
        style={{ opacity: 0.5 }}
        defaultOpen
      >
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent
          ref={contentRef}
          id="label"
          testId="content"
          className="content-extra"
          style={{ opacity: 0.4 }}
        >
          Lorem
        </TooltipContent>
      </Tooltip>
    )
    expect(screen.getByTestId("tooltip")).toHaveClass("tooltip", "extra")
    expect(screen.getByTestId("tooltip")).toHaveStyle({ opacity: "0.5" })
    expect(ref.current).toBe(screen.getByTestId("tooltip"))
    expect(screen.getByTestId("content")).toHaveClass(
      "tooltip-content",
      "content-extra"
    )
    expect(screen.getByTestId("content")).toHaveAttribute("id", "label")
    expect(screen.getByTestId("content")).toHaveStyle({ opacity: "0.4" })
    expect(contentRef.current).toBe(screen.getByTestId("content"))
    expect(screen.getByText("Hover me")).toHaveAttribute(
      "aria-describedby",
      "label"
    )
  })

  it("hashes every emitted class in mangled mode", () => {
    render(
      <TrilogyContextProvider mangled hash="x">
        <Tooltip testId="tooltip" defaultOpen>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent testId="content">Lorem</TooltipContent>
        </Tooltip>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("tooltip")).toHaveClass("tooltip_x")
    expect(screen.getByText("Hover me")).toHaveClass("tooltip-trigger_x")
    expect(screen.getByTestId("content")).toHaveClass(
      "tooltip-content_x",
      "tooltip-content--bottom_x",
      "bg-secondary_x"
    )
  })

  it("throws outside a Tooltip", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<TooltipTrigger>Hover</TooltipTrigger>)).toThrow(
      "Tooltip parts must be inside a Tooltip"
    )
    error.mockRestore()
  })
})

describe("Tooltip web delay and timeout", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it("opens immediately without a delay", () => {
    renderTooltip()
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("waits for the delay before opening on hover", () => {
    renderTooltip({ delay: 300 })
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(screen.queryByRole("tooltip")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(299)
    })
    expect(screen.queryByRole("tooltip")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("applies the delay to focus and cancels it when the pointer leaves early", () => {
    renderTooltip({ delay: 300 })
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    act(() => {
      vi.advanceTimersByTime(100)
    })
    fireEvent.mouseLeave(screen.getByTestId("tooltip"))
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByRole("tooltip")).toBeNull()
    fireEvent.focus(screen.getByText("Hover me"))
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("closes by itself after the timeout and reports it", () => {
    const change = vi.fn()
    renderTooltip({ timeout: 2000, onOpenChange: change })
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(1999)
    })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(screen.queryByRole("tooltip")).toBeNull()
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, undefined],
    ])
  })

  it("starts the timeout again on each opening and does not close by itself without it", () => {
    renderTooltip({ timeout: 1000 })
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole("tooltip")).toBeNull()
    fireEvent.mouseEnter(screen.getByTestId("tooltip"))
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(999)
    })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("keeps the content open indefinitely without a timeout", () => {
    renderTooltip({ defaultOpen: true })
    act(() => {
      vi.advanceTimersByTime(60000)
    })
    expect(screen.getByRole("tooltip")).toBeInTheDocument()
  })

  it("renders the content in a portal on document.body, anchored with a point", () => {
    render(
      <Tooltip testId="tooltip" defaultOpen placement="top">
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent testId="content">Lorem ipsum</TooltipContent>
      </Tooltip>
    )
    const content = screen.getByRole("tooltip")
    expect(screen.getByTestId("tooltip")).not.toContainElement(content)
    expect(document.body).toContainElement(content)
    expect(content.style.position).toBe("absolute")
    expect(content.style.top).toBe("-8px")
    expect(content.style.left).toBe("0px")
  })
})
