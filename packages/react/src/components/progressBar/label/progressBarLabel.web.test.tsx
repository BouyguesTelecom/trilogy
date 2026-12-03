import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressBar } from "../progressBar.web"
import { ProgressBarLabel } from "./progressBarLabel.web"

describe("ProgressBarLabel web", () => {
  it("renders its content as the label of the bar", () => {
    render(
      <ProgressBar value={40}>
        <ProgressBarLabel>Upload progress</ProgressBarLabel>
      </ProgressBar>
    )
    const label = screen.getByText("Upload progress")
    expect(label).toHaveClass("progress-bar-label")
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-labelledby",
      label.id
    )
  })

  it("forwards testId, className, style and ref", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <ProgressBar value={40}>
        <ProgressBarLabel
          ref={ref}
          testId="label"
          className="custom"
          style={{ margin: 4 }}
        >
          Upload
        </ProgressBarLabel>
      </ProgressBar>
    )
    const label = screen.getByTestId("label")
    expect(ref.current).toBe(label)
    expect(label).toHaveClass("progress-bar-label", "custom")
    expect(label).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarLabel>Upload</ProgressBarLabel>)).toThrow(
      "inside a ProgressBar"
    )
    error.mockRestore()
  })
})
