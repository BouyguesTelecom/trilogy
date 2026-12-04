import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputProgressBar } from "./inputProgressBar.web"

const bar = () => screen.getByRole("progressbar")
const colorOf = () =>
  Array.from(bar().querySelector(".progress-bar-item")?.classList ?? []).find(
    (name) => name.includes("--color-")
  )

describe("InputProgressBar web", () => {
  it("is a named progressbar over the scale from 0 to max", () => {
    render(
      <InputProgressBar
        value={2}
        max={4}
        accessibilityLabel="Password strength"
      />
    )
    expect(
      screen.getByRole("progressbar", { name: "Password strength" })
    ).toHaveAttribute("aria-valuenow", "2")
    expect(bar()).toHaveAttribute("aria-valuemax", "4")
  })

  it("defaults the scale to 100 and the value to 0 outside an InputSecurity", () => {
    render(<InputProgressBar accessibilityLabel="Strength" />)
    expect(bar()).toHaveAttribute("aria-valuemax", "100")
    expect(bar()).toHaveAttribute("aria-valuenow", "0")
  })

  it.each([
    [1, "progress-bar-item--color-error"],
    [2, "progress-bar-item--color-error"],
    [3, "progress-bar-item--color-warning"],
    [4, "progress-bar-item--color-success"],
  ])("with %i of 4 satisfied, uses %s", (value, expected) => {
    render(
      <InputProgressBar value={value} max={4} accessibilityLabel="Strength" />
    )
    expect(colorOf()).toBe(expected)
  })

  it("forwards the ref, the class name and the identifiers", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <InputProgressBar
        ref={ref}
        value={1}
        max={2}
        testId="strength"
        className="custom"
        accessibilityLabel="Strength"
      />
    )
    expect(ref.current).toBe(screen.getByTestId("strength"))
    expect(screen.getByTestId("strength")).toHaveClass("custom")
  })
})
