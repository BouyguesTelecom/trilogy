import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LabelSize } from "./label.types"
import { Label } from "./label.web"

describe("Label web", () => {
  it("renders a bold label with base typography and no size modifier by default", () => {
    render(<Label testId="label">Name</Label>)
    const label = screen.getByTestId("label")
    expect(label.tagName).toBe("LABEL")
    expect(label).toHaveClass("label")
    expect(label).not.toHaveClass("label--size-base")
    expect(label).toHaveTextContent("Name")
  })

  it("applies the base size modifier when explicitly requested", () => {
    render(
      <Label size={LabelSize.base} testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveClass("label--size-base")
  })

  it.each(Object.values(LabelSize))("applies size %s", (size) => {
    render(
      <Label size={size} testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveClass(`label--size-${size}`)
  })

  it("accepts a size as a JSX string literal", () => {
    render(
      <Label size="lg" testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveClass("label--size-lg")
  })

  it("falls back to size base for an invalid size", () => {
    render(
      <Label size={99 as unknown as LabelSize} testId="label">
        Name
      </Label>
    )
    expect(screen.getByTestId("label")).toHaveClass("label--size-base")
  })

  it("links to a control with htmlFor", () => {
    render(
      <>
        <Label htmlFor="name">Name</Label>
        <input id="name" />
      </>
    )
    expect(screen.getByLabelText("Name")).toHaveAttribute("id", "name")
  })

  it("keeps its identifiers, class name and accessible label", () => {
    render(
      <Label testId="label" className="extra" id="own" accessibilityLabel="Own">
        Name
      </Label>
    )
    const label = screen.getByTestId("label")
    expect(label).toHaveClass("extra")
    expect(label).toHaveAttribute("id", "own")
    expect(label).toHaveAttribute("aria-label", "Own")
  })

  it("forwards the ref", () => {
    const ref = createRef<HTMLLabelElement>()
    render(<Label ref={ref}>Name</Label>)
    expect(ref.current?.tagName).toBe("LABEL")
  })
})
