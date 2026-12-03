import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ProgressCircle } from "../progressCircle.web"
import { ProgressCircleLabel } from "./progressCircleLabel.web"

describe("ProgressCircleLabel web", () => {
  it("shows its children", () => {
    render(
      <ProgressCircle value={56}>
        <ProgressCircleLabel testId="label">/50 Go</ProgressCircleLabel>
      </ProgressCircle>
    )
    expect(screen.getByTestId("label")).toHaveTextContent("/50 Go")
    expect(screen.getByTestId("label")).toHaveClass("progress-circle-label")
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <ProgressCircle value={56}>
        <ProgressCircleLabel
          ref={ref}
          id="label-id"
          testId="label"
          className="custom"
          style={{ margin: 4 }}
        >
          /50 Go
        </ProgressCircleLabel>
      </ProgressCircle>
    )
    const label = screen.getByTestId("label")
    expect(ref.current).toBe(label)
    expect(label).toHaveAttribute("id", "label-id")
    expect(label).toHaveClass("custom")
    expect(label).toHaveStyle({ margin: "4px" })
  })
})
