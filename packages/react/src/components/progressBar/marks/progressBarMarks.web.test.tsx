import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressBarMark } from "../mark/progressBarMark.web"
import { ProgressBar } from "../progressBar.web"
import { ProgressBarMarks } from "./progressBarMarks.web"

describe("ProgressBarMarks web", () => {
  it("holds the marks below the track, hidden from assistive technologies", () => {
    render(
      <ProgressBar value={40}>
        <ProgressBarMarks testId="marks">
          <ProgressBarMark value={0} />
        </ProgressBarMarks>
      </ProgressBar>
    )
    const marks = screen.getByTestId("marks")
    expect(marks).toHaveClass("progress-bar-marks")
    expect(marks).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByRole("progressbar").nextElementSibling).toBe(marks)
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ProgressBar value={40}>
        <ProgressBarMarks
          ref={ref}
          id="marks-id"
          testId="marks"
          className="custom"
          style={{ margin: 4 }}
        />
      </ProgressBar>
    )
    const marks = screen.getByTestId("marks")
    expect(ref.current).toBe(marks)
    expect(marks).toHaveAttribute("id", "marks-id")
    expect(marks).toHaveClass("custom")
    expect(marks).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarMarks />)).toThrow("inside a ProgressBar")
    error.mockRestore()
  })
})
