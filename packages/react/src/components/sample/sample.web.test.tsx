import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Sample } from "./sample.web"

describe("Sample web", () => {
  it("renders a paragraph with only its reusable class", () => {
    render(<Sample testId="sample">Example text</Sample>)
    const sample = screen.getByTestId("sample")
    expect(sample.tagName).toBe("P")
    expect(sample).toHaveClass("sample")
    expect(sample).not.toHaveClass("text")
    expect(sample).toHaveTextContent("Example text")
  })

  it("forwards identifiers and caller classes and styles", () => {
    render(
      <Sample
        id="description"
        testId="sample"
        className="extra"
        style={{ marginTop: 4 }}
      >
        Example
      </Sample>
    )
    const sample = screen.getByTestId("sample")
    expect(sample).toHaveAttribute("id", "description")
    expect(sample).toHaveClass("sample", "extra")
    expect(sample).toHaveStyle({ marginTop: "4px" })
  })
})
