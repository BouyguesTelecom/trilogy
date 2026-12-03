import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { PopoverContent } from "./content/popoverContent.web"
import { Popover } from "./popover.web"
import { PopoverTrigger } from "./trigger/popoverTrigger.web"

describe("Popover web", () => {
  it("opens from a text trigger and toggles closed", () => {
    const change = vi.fn()
    render(
      <Popover onOpenChange={change}>
        <PopoverTrigger>Open Popover</PopoverTrigger>
        <PopoverContent>Details</PopoverContent>
      </Popover>
    )
    const trigger = screen.getByRole("button", { name: "Open Popover" })
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByRole("dialog")).toBeNull()
    fireEvent.click(trigger)
    expect(screen.getByRole("dialog")).toHaveTextContent("Details")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(trigger).toHaveAttribute(
      "aria-controls",
      screen.getByRole("dialog").id
    )
    fireEvent.click(trigger)
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(change.mock.calls).toEqual([
      [true, expect.anything()],
      [false, expect.anything()],
    ])
  })

  it("calls onClick on every trigger activation, for text and element triggers", () => {
    const click = vi.fn()
    render(
      <>
        <Popover onClick={click}>
          <PopoverTrigger>Text</PopoverTrigger>
        </Popover>
        <Popover onClick={click}>
          <PopoverTrigger>
            <button type="button">Element</button>
          </PopoverTrigger>
        </Popover>
      </>
    )
    fireEvent.click(screen.getByRole("button", { name: "Text" }))
    fireEvent.click(screen.getByRole("button", { name: "Element" }))
    expect(click).toHaveBeenCalledTimes(2)
  })

  it("uses an element child as the trigger", () => {
    render(
      <Popover>
        <PopoverTrigger>
          <button type="button" data-testid="custom">
            Custom
          </button>
        </PopoverTrigger>
        <PopoverContent>Details</PopoverContent>
      </Popover>
    )
    const trigger = screen.getByTestId("custom")
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  it("preserves controlled visibility and reports requests", () => {
    const change = vi.fn()
    render(
      <Popover open={false} onOpenChange={change}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Details</PopoverContent>
      </Popover>
    )
    fireEvent.click(screen.getByRole("button"))
    expect(change).toHaveBeenCalledWith(true, expect.anything())
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("supports defaultOpen", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Details</PopoverContent>
      </Popover>
    )
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  it("closes on outside press and keeps content presses open", () => {
    render(
      <div>
        <button type="button">Outside</button>
        <Popover defaultOpen>
          <PopoverTrigger>Open</PopoverTrigger>
          <PopoverContent>Details</PopoverContent>
        </Popover>
      </div>
    )
    fireEvent.pointerDown(screen.getByText("Details"))
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }))
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("closes with Escape and restores focus to the trigger", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <input aria-label="Field" />
        </PopoverContent>
      </Popover>
    )
    fireEvent.keyDown(screen.getByLabelText("Field"), { key: "Escape" })
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(screen.getByRole("button", { name: "Open" })).toHaveFocus()
  })

  it("forwards common props and refs", () => {
    const ref = { current: null as HTMLDivElement | null }
    const contentRef = { current: null as HTMLDivElement | null }
    render(
      <Popover
        ref={ref}
        id="root"
        testId="root"
        className="extra"
        style={{ opacity: 0.5 }}
        defaultOpen
      >
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent
          ref={contentRef}
          id="panel"
          testId="panel"
          className="panel-extra"
          style={{ opacity: 0.4 }}
        >
          Details
        </PopoverContent>
      </Popover>
    )
    expect(screen.getByTestId("root")).toHaveClass("popover", "extra")
    expect(screen.getByTestId("root")).toHaveStyle({ opacity: "0.5" })
    expect(ref.current).toBe(screen.getByTestId("root"))
    expect(screen.getByTestId("panel")).toHaveClass(
      "popover-content",
      "panel-extra"
    )
    expect(screen.getByTestId("panel")).toHaveAttribute("id", "panel")
    expect(screen.getByTestId("panel")).toHaveStyle({ opacity: "0.4" })
    expect(contentRef.current).toBe(screen.getByTestId("panel"))
    expect(screen.getByRole("button", { name: "Open" })).toHaveAttribute(
      "aria-controls",
      "panel"
    )
  })

  it("hashes every emitted class in mangled mode", () => {
    render(
      <TrilogyContextProvider mangled hash="x">
        <Popover testId="root" defaultOpen>
          <PopoverTrigger>Open</PopoverTrigger>
          <PopoverContent testId="panel">Details</PopoverContent>
        </Popover>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("root")).toHaveClass("popover_x")
    expect(screen.getByTestId("panel")).toHaveClass("popover-content_x")
    expect(screen.getByRole("button", { name: "Open" })).toHaveClass(
      "popover-trigger_x"
    )
  })

  it("throws outside a Popover", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<PopoverTrigger>Open</PopoverTrigger>)).toThrow(
      "Popover parts must be inside a Popover"
    )
    error.mockRestore()
  })

  it("moves the focus into the panel on open and keeps it open on inside presses", () => {
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <button type="button">Inside</button>
        </PopoverContent>
      </Popover>
    )
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    const panel = screen.getByRole("dialog")
    expect(panel).toHaveFocus()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Inside" }))
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    fireEvent.pointerDown(document.body)
    expect(screen.queryByRole("dialog")).toBeNull()
  })

  it("closes and returns the focus to the trigger when tabbing out of the panel", () => {
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <button type="button">Inside</button>
        </PopoverContent>
      </Popover>
    )
    const trigger = screen.getByRole("button", { name: "Open" })
    fireEvent.click(trigger)
    screen.getByRole("button", { name: "Inside" }).focus()
    fireEvent.keyDown(screen.getByRole("button", { name: "Inside" }), {
      key: "Tab",
    })
    expect(screen.queryByRole("dialog")).toBeNull()
    expect(trigger).toHaveFocus()
  })

  it("closes on Escape pressed inside the portal content", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <button type="button">Inside</button>
        </PopoverContent>
      </Popover>
    )
    fireEvent.keyDown(screen.getByRole("button", { name: "Inside" }), {
      key: "Escape",
    })
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})
