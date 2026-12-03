import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressBarMarks } from "../marks/progressBarMarks.web"
import { ProgressBar } from "../progressBar.web"
import { ProgressBarMark } from "./progressBarMark.web"

const inBar = (
  mark: React.ReactNode,
  props: { min?: number; max?: number } = {}
) =>
  render(
    <ProgressBar value={40} {...props}>
      <ProgressBarMarks>{mark}</ProgressBarMarks>
    </ProgressBar>
  )

describe("ProgressBarMark web", () => {
  it("shows its value by default", () => {
    inBar(<ProgressBarMark value={50} testId="mark" />)
    expect(screen.getByTestId("mark")).toHaveTextContent("50")
    expect(screen.getByTestId("mark")).toHaveClass("progress-bar-mark")
  })

  it("shows its children instead of the value", () => {
    inBar(
      <ProgressBarMark value={50} testId="mark">
        Half
      </ProgressBarMark>
    )
    expect(screen.getByTestId("mark")).toHaveTextContent("Half")
  })

  it.each([
    [0, "0%"],
    [50, "50%"],
    [100, "100%"],
    [150, "100%"],
  ])("places %s at %s of the scale", (value, left) => {
    inBar(<ProgressBarMark value={value} testId="mark" />)
    expect(screen.getByTestId("mark").style.left).toBe(left)
  })

  it("measures its place from min", () => {
    inBar(<ProgressBarMark value={70} testId="mark" />, { min: 20, max: 120 })
    expect(screen.getByTestId("mark").style.left).toBe("50%")
  })

  it("forwards id, className, style and ref, the style winning", () => {
    const ref = createRef<HTMLSpanElement>()
    inBar(
      <ProgressBarMark
        ref={ref}
        value={50}
        id="mark-id"
        testId="mark"
        className="custom"
        style={{ left: "10px", opacity: 0.5 }}
      />
    )
    const mark = screen.getByTestId("mark")
    expect(ref.current).toBe(mark)
    expect(mark).toHaveAttribute("id", "mark-id")
    expect(mark).toHaveClass("custom")
    expect(mark.style.left).toBe("10px")
    expect(mark).toHaveStyle({ opacity: "0.5" })
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarMark value={50} />)).toThrow(
      "inside a ProgressBar"
    )
    error.mockRestore()
  })
})
