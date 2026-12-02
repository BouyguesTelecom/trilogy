import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { act, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { CountdownFormat, CountdownSize } from "./countdown.types"
import { Countdown } from "./countdown.web"

const start = new Date("2030-01-01T00:00:00Z")
const deadline = new Date(
  start.getTime() + 2 * 86400000 + 3 * 3600000 + 4 * 60000 + 5000
)

describe("Countdown web", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(start)
  })
  afterEach(() => {
    vi.useRealTimers()
  })
  it.each([
    [CountdownFormat.DAY_HOUR_MIN_SEC, "02J:03H:04M:05S"],
    [CountdownFormat.HOUR_MIN_SEC, "51H:04M:05S"],
    [CountdownFormat.MIN_SEC, "3064M:05S"],
    [CountdownFormat.SEC, "183845S"],
    [CountdownFormat.DAY, "03J"],
    [CountdownFormat.DAY_HOUR, "02J:04H"],
    [CountdownFormat.DAY_HOUR_MIN, "02J:03H:05M"],
  ])("renders %s with all remaining time", (format, expected) => {
    render(<Countdown deadline={deadline} format={format} testId="timer" />)
    expect(screen.getByTestId("timer")).toHaveTextContent(expected)
  })
  it("exposes a named timer without live announcements and hides separators", () => {
    const { rerender } = render(
      <Countdown deadline={deadline} testId="timer" />
    )
    const timer = screen.getByRole("timer", { name: "Countdown" })
    expect(timer).toBe(screen.getByTestId("timer"))
    expect(timer).not.toHaveAttribute("aria-live", "assertive")
    expect(timer.querySelectorAll('[aria-hidden="true"]')).toHaveLength(3)
    rerender(<Countdown deadline={deadline} label="Offer ends in" />)
    expect(screen.getByRole("timer", { name: "Offer ends in" })).toBeTruthy()
  })
  it("updates immediately, clamps to zero, and cleans up the timer", () => {
    const { unmount } = render(
      <Countdown
        deadline={new Date(start.getTime() + 2100)}
        format={CountdownFormat.SEC}
        testId="timer"
      />
    )
    expect(screen.getByTestId("timer")).toHaveTextContent("03S")
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByTestId("timer")).toHaveTextContent("02S")
    act(() => vi.advanceTimersByTime(3000))
    expect(screen.getByTestId("timer")).toHaveTextContent("00S")
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  it("handles an expired or invalid deadline and responds to deadline changes", () => {
    const { rerender } = render(
      <Countdown
        deadline={new Date(start.getTime() - 1)}
        format={CountdownFormat.SEC}
        testId="timer"
      />
    )
    expect(screen.getByTestId("timer")).toHaveTextContent("00S")
    rerender(
      <Countdown
        deadline={new Date(start.getTime() + 5000)}
        format={CountdownFormat.SEC}
        testId="timer"
      />
    )
    expect(screen.getByTestId("timer")).toHaveTextContent("05S")
    rerender(
      <Countdown
        deadline={new Date(NaN)}
        format={CountdownFormat.SEC}
        testId="timer"
      />
    )
    expect(screen.getByTestId("timer")).toHaveTextContent("00S")
  })
  it("crosses a unit boundary and clears an active timer on unmount", () => {
    const { unmount } = render(
      <Countdown
        deadline={new Date(start.getTime() + 60_000)}
        format={CountdownFormat.MIN_SEC}
        testId="timer"
      />
    )
    expect(screen.getByTestId("timer")).toHaveTextContent("01M:00S")
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByTestId("timer")).toHaveTextContent("00M:59S")
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  it("forwards ref, styles and hashed classes", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <TrilogyContextProvider mangled hash="x">
        <Countdown
          ref={ref}
          deadline={deadline}
          size={CountdownSize.small}
          background="success"
          className="extra"
          id="timer"
          testId="timer"
          style={{ opacity: 0.5 }}
        />
      </TrilogyContextProvider>
    )
    const timer = screen.getByTestId("timer")
    expect(ref.current).toBe(timer)
    expect(timer).toHaveAttribute("id", "timer")
    expect(timer).toHaveStyle({ opacity: "0.5" })
    expect(timer).toHaveClass(
      "countdown_x",
      "countdown--small_x",
      "bg-success_x",
      "extra_x"
    )
  })
  it("uses the default background while allowing a background override", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const sass = createRequire(resolve(stylesRoot, "package.json"))("sass") as {
      compile: (path: string) => { css: string }
    }
    const style = document.createElement("style")
    style.textContent = sass.compile(
      resolve(stylesRoot, "src/trilogy.scss")
    ).css
    document.head.append(style)
    try {
      const { rerender } = render(
        <Countdown deadline={deadline} testId="timer" />
      )
      expect(
        getComputedStyle(screen.getByTestId("timer")).backgroundColor
      ).toBe("rgb(250, 237, 231)")
      rerender(
        <Countdown deadline={deadline} background="success" testId="timer" />
      )
      expect(
        getComputedStyle(screen.getByTestId("timer")).backgroundColor
      ).toBe("rgb(38, 124, 81)")
    } finally {
      style.remove()
    }
  })
})
