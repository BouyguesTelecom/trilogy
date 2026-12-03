import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressCircleItems } from "../items/progressCircleItems.web"
import { ProgressCircle } from "../progressCircle.web"
import { ProgressCircleItem } from "./progressCircleItem.web"

describe("ProgressCircleItem web", () => {
  it("draws its arc on the ring of the circle", () => {
    render(
      <ProgressCircle size="small">
        <ProgressCircleItems>
          <ProgressCircleItem value={50} testId="item" />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const item = screen.getByTestId("item")
    expect(item).toHaveClass(
      "progress-circle-item",
      "progress-circle-item--color-primary"
    )
    expect(item).toHaveAttribute("r", "38")
    expect(item).toHaveAttribute("cx", "40")
    expect(item).toHaveAttribute("stroke-width", "4")
  })

  it("forwards id and ref", () => {
    const ref = createRef<SVGCircleElement>()
    render(
      <ProgressCircle>
        <ProgressCircleItems>
          <ProgressCircleItem ref={ref} value={50} id="item-id" testId="item" />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    expect(ref.current).toBe(screen.getByTestId("item"))
    expect(ref.current).toHaveAttribute("id", "item-id")
  })

  it("fails outside a ProgressCircleItems", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() =>
      render(
        <ProgressCircle>
          <ProgressCircleItem value={50} />
        </ProgressCircle>
      )
    ).toThrow("direct child of ProgressCircleItems")
    error.mockRestore()
  })
})
