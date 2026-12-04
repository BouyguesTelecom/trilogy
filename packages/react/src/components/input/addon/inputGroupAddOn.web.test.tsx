import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputGroupAddOn } from "./inputGroupAddOn.web"

describe("InputGroupAddOn web", () => {
  it("renders content and custom classes", () => {
    render(
      <InputGroupAddOn testId="addon" className="custom">
        EUR
      </InputGroupAddOn>
    )
    expect(screen.getByTestId("addon")).toHaveClass(
      "input-group-add-on",
      "custom"
    )
    expect(screen.getByText("EUR")).toBeInTheDocument()
  })
})
