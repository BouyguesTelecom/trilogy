import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressCircleItem } from "../item/progressCircleItem.web"
import { ProgressCircle } from "../progressCircle.web"
import { ProgressCircleItems } from "./progressCircleItems.web"

describe("ProgressCircleItems web", () => {
  it("is the progressbar of the circle and holds its items", () => {
    render(
      <ProgressCircle min={10} max={60}>
        <ProgressCircleItems testId="ring">
          <ProgressCircleItem value={20} />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const ring = screen.getByRole("progressbar")
    expect(ring).toBe(screen.getByTestId("ring"))
    expect(ring).toHaveAttribute("aria-valuemin", "10")
    expect(ring).toHaveAttribute("aria-valuemax", "60")
    expect(ring).toHaveAttribute("aria-valuenow", "30")
    expect(ring.querySelectorAll(".progress-circle-item")).toHaveLength(1)
    expect(ring.querySelector(".progress-circle-track")).not.toBeNull()
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<SVGSVGElement>()
    render(
      <ProgressCircle>
        <ProgressCircleItems
          ref={ref}
          id="ring-id"
          testId="ring"
          className="custom"
          style={{ opacity: 0.5 }}
        >
          <ProgressCircleItem value={20} />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const ring = screen.getByTestId("ring")
    expect(ref.current).toBe(ring)
    expect(ring).toHaveAttribute("id", "ring-id")
    expect(ring).toHaveClass("progress-circle-ring", "custom")
    expect(ring).toHaveStyle({ opacity: "0.5" })
  })

  it("fails outside a ProgressCircle", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressCircleItems />)).toThrow(
      "inside a ProgressCircle"
    )
    error.mockRestore()
  })
})
