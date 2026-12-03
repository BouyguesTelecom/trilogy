import { createRef } from "react"
import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { Fab } from "./fab.web"

describe("Fab web", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders a collapsed button named by its label, with a hidden icon", () => {
    render(
      <Fab icon={<svg data-testid="icon" />} testId="fab">
        New conversation
      </Fab>
    )
    const fab = screen.getByRole("button", { name: "New conversation" })
    expect(fab).toBe(screen.getByTestId("fab"))
    expect(fab).toHaveClass("fab")
    expect(fab).not.toHaveClass("fab--extended")
    expect(fab).toHaveAttribute("type", "button")
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("expands on hover and collapses on leave", () => {
    const onExtendedChange = vi.fn()
    render(
      <Fab onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    fireEvent.mouseEnter(fab)
    expect(fab).toHaveClass("fab--extended")
    fireEvent.mouseLeave(fab)
    expect(fab).not.toHaveClass("fab--extended")
    expect(onExtendedChange.mock.calls).toEqual([
      [true, expect.objectContaining({ type: "mouseenter" })],
      [false, expect.objectContaining({ type: "mouseleave" })],
    ])
  })

  it("expands on focus, collapses on blur and on Escape", () => {
    render(<Fab testId="fab">Label</Fab>)
    const fab = screen.getByTestId("fab")
    fireEvent.focus(fab)
    expect(fab).toHaveClass("fab--extended")
    fireEvent.keyDown(fab, { key: "Escape" })
    expect(fab).not.toHaveClass("fab--extended")
    fireEvent.focus(fab)
    fireEvent.blur(fab)
    expect(fab).not.toHaveClass("fab--extended")
  })

  it("waits for the delay before expanding and cancels it when the pointer leaves", () => {
    render(
      <Fab delay={300} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    fireEvent.mouseEnter(fab)
    act(() => vi.advanceTimersByTime(299))
    expect(fab).not.toHaveClass("fab--extended")
    act(() => vi.advanceTimersByTime(1))
    expect(fab).toHaveClass("fab--extended")
    fireEvent.mouseLeave(fab)
    fireEvent.mouseEnter(fab)
    fireEvent.mouseLeave(fab)
    act(() => vi.advanceTimersByTime(1000))
    expect(fab).not.toHaveClass("fab--extended")
  })

  it("collapses by itself after the timeout", () => {
    render(
      <Fab timeout={2000} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    fireEvent.mouseEnter(fab)
    act(() => vi.advanceTimersByTime(1999))
    expect(fab).toHaveClass("fab--extended")
    act(() => vi.advanceTimersByTime(1))
    expect(fab).not.toHaveClass("fab--extended")
    expect(vi.getTimerCount()).toBe(0)
  })

  it("supports defaultExtended and a controlled extended value", () => {
    const onExtendedChange = vi.fn()
    const { rerender } = render(
      <Fab defaultExtended testId="fab">
        Label
      </Fab>
    )
    expect(screen.getByTestId("fab")).toHaveClass("fab--extended")
    rerender(
      <Fab extended={false} onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    expect(fab).not.toHaveClass("fab--extended")
    fireEvent.mouseEnter(fab)
    expect(onExtendedChange).toHaveBeenCalledWith(true, expect.anything())
    expect(fab).not.toHaveClass("fab--extended")
    rerender(
      <Fab extended testId="fab">
        Label
      </Fab>
    )
    expect(fab).toHaveClass("fab--extended")
  })

  it("does not expand or activate when disabled", async () => {
    const onClick = vi.fn()
    render(
      <Fab disabled onClick={onClick} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    expect(fab).toBeDisabled()
    fireEvent.mouseEnter(fab)
    expect(fab).not.toHaveClass("fab--extended")
    fireEvent.click(fab)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("calls onClick", async () => {
    vi.useRealTimers()
    const onClick = vi.fn()
    render(<Fab onClick={onClick}>Label</Fab>)
    await userEvent.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("positions with numeric edge offsets and pins to the viewport only with fixed", () => {
    const { rerender } = render(
      <Fab placement={{ bottom: 16, right: 24 }} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    expect(fab).toHaveClass("fab--placed")
    expect(fab).not.toHaveClass("fab--fixed")
    expect(fab).toHaveStyle({ bottom: "16px", right: "24px" })
    expect(fab.style.top).toBe("")
    rerender(
      <Fab
        placement={{ top: 8, left: 8 }}
        fixed
        style={{ top: 40 }}
        testId="fab"
      >
        Label
      </Fab>
    )
    expect(fab).toHaveClass("fab--placed", "fab--fixed")
    expect(fab).toHaveStyle({ top: "40px", left: "8px" })
    rerender(
      <Fab fixed testId="fab">
        Label
      </Fab>
    )
    expect(fab).not.toHaveClass("fab--placed", "fab--fixed")
  })

  it("uses accessibilityLabel as the name of an icon-only Fab and forwards common props", () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Fab
        ref={ref}
        icon={<svg />}
        accessibilityLabel="New conversation"
        id="fab-id"
        className="extra"
        style={{ opacity: 0.5 }}
      />
    )
    const fab = screen.getByRole("button", { name: "New conversation" })
    expect(fab).toHaveAttribute("id", "fab-id")
    expect(fab).toHaveClass("fab", "extra")
    expect(fab).toHaveStyle({ opacity: "0.5" })
    expect(ref.current).toBe(fab)
  })

  it("reports no event when the timeout collapses it", () => {
    const onExtendedChange = vi.fn()
    render(
      <Fab timeout={1000} onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    fireEvent.mouseEnter(screen.getByTestId("fab"))
    act(() => vi.advanceTimersByTime(1000))
    expect(onExtendedChange).toHaveBeenLastCalledWith(false, undefined)
  })
})
