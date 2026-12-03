import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressBar } from "../progressBar.web"
import { ProgressBarValue } from "./progressBarValue.web"

describe("ProgressBarValue web", () => {
  it("shows the current value of the bar, hidden from assistive technologies", () => {
    render(
      <ProgressBar value={56}>
        <ProgressBarValue testId="value" />
      </ProgressBar>
    )
    const value = screen.getByTestId("value")
    expect(value).toHaveTextContent("56")
    expect(value).toHaveClass("progress-bar-value")
    expect(value).toHaveAttribute("aria-hidden", "true")
  })

  it("shows its children instead of the value", () => {
    render(
      <ProgressBar value={56}>
        <ProgressBarValue testId="value">56 of 100</ProgressBarValue>
      </ProgressBar>
    )
    expect(screen.getByTestId("value")).toHaveTextContent("56 of 100")
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <ProgressBar value={56}>
        <ProgressBarValue
          ref={ref}
          id="value-id"
          testId="value"
          className="custom"
          style={{ margin: 4 }}
        />
      </ProgressBar>
    )
    const value = screen.getByTestId("value")
    expect(ref.current).toBe(value)
    expect(value).toHaveAttribute("id", "value-id")
    expect(value).toHaveClass("progress-bar-value", "custom")
    expect(value).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarValue />)).toThrow("inside a ProgressBar")
    error.mockRestore()
  })
})
