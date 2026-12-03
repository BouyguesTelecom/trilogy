import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressCircle } from "../progressCircle.web"
import { ProgressCircleContent } from "./progressCircleContent.web"

describe("ProgressCircleContent web", () => {
  it("holds the content of the center, hidden from assistive technologies", () => {
    render(
      <ProgressCircle value={25}>
        <ProgressCircleContent testId="content">Center</ProgressCircleContent>
      </ProgressCircle>
    )
    const content = screen.getByTestId("content")
    expect(content).toHaveClass("progress-circle-content")
    expect(content).toHaveAttribute("aria-hidden", "true")
    expect(content).toHaveTextContent("Center")
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ProgressCircle value={25}>
        <ProgressCircleContent
          ref={ref}
          id="content-id"
          testId="content"
          className="custom"
          style={{ margin: 4 }}
        />
      </ProgressCircle>
    )
    const content = screen.getByTestId("content")
    expect(ref.current).toBe(content)
    expect(content).toHaveAttribute("id", "content-id")
    expect(content).toHaveClass("custom")
    expect(content).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressCircle", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressCircleContent />)).toThrow(
      "inside a ProgressCircle"
    )
    error.mockRestore()
  })
})
