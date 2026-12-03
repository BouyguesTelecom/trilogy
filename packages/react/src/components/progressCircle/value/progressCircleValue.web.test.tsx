import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressCircle } from "../progressCircle.web"
import { ProgressCircleValue } from "./progressCircleValue.web"

describe("ProgressCircleValue web", () => {
  it("shows the current value of the circle", () => {
    render(
      <ProgressCircle value={56}>
        <ProgressCircleValue testId="value" />
      </ProgressCircle>
    )
    expect(screen.getByTestId("value")).toHaveTextContent("56")
    expect(screen.getByTestId("value")).toHaveClass("progress-circle-value")
  })

  it("shows its children instead of the value", () => {
    render(
      <ProgressCircle value={56}>
        <ProgressCircleValue testId="value">56 Go</ProgressCircleValue>
      </ProgressCircle>
    )
    expect(screen.getByTestId("value")).toHaveTextContent("56 Go")
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <ProgressCircle value={56}>
        <ProgressCircleValue
          ref={ref}
          id="value-id"
          testId="value"
          className="custom"
          style={{ margin: 4 }}
        />
      </ProgressCircle>
    )
    const value = screen.getByTestId("value")
    expect(ref.current).toBe(value)
    expect(value).toHaveAttribute("id", "value-id")
    expect(value).toHaveClass("custom")
    expect(value).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressCircle", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressCircleValue />)).toThrow(
      "inside a ProgressCircle"
    )
    error.mockRestore()
  })
})
