import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SegmentedControl } from "../segmentedControl.web"
import { SegmentedControlItem } from "./segmentedControlItem.web"

describe("SegmentedControlItem web", () => {
  it("renders a radio button that reflects the selection", () => {
    render(
      <SegmentedControl defaultValue="a">
        <SegmentedControlItem value="a">A</SegmentedControlItem>
        <SegmentedControlItem value="b">B</SegmentedControlItem>
      </SegmentedControl>
    )
    const a = screen.getByRole("radio", { name: "A" })
    expect(a.tagName.toLowerCase()).toBe("button")
    expect(a).toHaveAttribute("type", "button")
    expect(a).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("radio", { name: "B" })).toHaveAttribute(
      "aria-checked",
      "false"
    )
  })

  it("selects its own value on click", () => {
    const onValueChange = vi.fn()
    render(
      <SegmentedControl defaultValue="a" onValueChange={onValueChange}>
        <SegmentedControlItem value="a">A</SegmentedControlItem>
        <SegmentedControlItem value="b">B</SegmentedControlItem>
      </SegmentedControl>
    )
    fireEvent.click(screen.getByRole("radio", { name: "B" }))
    expect(onValueChange).toHaveBeenCalledWith("b", expect.anything())
  })

  it("is disabled by its own disabled prop", () => {
    render(
      <SegmentedControl defaultValue="a">
        <SegmentedControlItem value="a" disabled>
          A
        </SegmentedControlItem>
      </SegmentedControl>
    )
    expect(screen.getByRole("radio", { name: "A" })).toBeDisabled()
  })
})
