import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Control } from "./control.web"

describe("Control", () => {
  it("renders only the control block class with validation and disabled states", () => {
    render(
      <Control testId="control" status="error" disabled>
        <input aria-label="Email" />
      </Control>
    )

    const control = screen.getByTestId("control")
    expect(control).toHaveClass("control")
    expect(control).not.toHaveClass("input-control", "textarea-control")
    expect(control).toHaveAttribute("data-status", "error")
    expect(control).toHaveAttribute("data-disabled", "true")
  })

  it("supports counter state and consumer classes", () => {
    render(
      <Control testId="control" counter className="extra">
        <textarea aria-label="Message" />
      </Control>
    )

    const control = screen.getByTestId("control")
    expect(control).toHaveClass("control", "extra")
    expect(control).toHaveAttribute("data-counter", "true")
  })
})
