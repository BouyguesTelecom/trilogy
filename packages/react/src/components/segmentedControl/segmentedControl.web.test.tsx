import { createRef } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SegmentedControlItem } from "./item/segmentedControlItem.web"
import { SegmentedControl } from "./segmentedControl.web"

const radio = (name: string) => screen.getByRole("radio", { name })
const group = () => screen.getByRole("radiogroup")

const renderControl = (
  props: Partial<React.ComponentProps<typeof SegmentedControl>> = {}
) =>
  render(
    <SegmentedControl accessibilityLabel="View" testId="control" {...props}>
      <SegmentedControlItem value="day">Day</SegmentedControlItem>
      <SegmentedControlItem value="week">Week</SegmentedControlItem>
      <SegmentedControlItem value="month">Month</SegmentedControlItem>
    </SegmentedControl>
  )

describe("SegmentedControl web", () => {
  it("renders a labelled radiogroup of radio items", () => {
    renderControl({ defaultValue: "day" })
    expect(group()).toHaveAttribute("aria-label", "View")
    expect(group()).toHaveClass("segmented-control")
    expect(screen.getAllByRole("radio")).toHaveLength(3)
    expect(radio("Day")).toHaveClass("segmented-control-item")
  })

  it("selects nothing without a value", () => {
    const { container } = renderControl()
    screen
      .getAllByRole("radio")
      .forEach((item) => expect(item).toHaveAttribute("aria-checked", "false"))
    expect(container.querySelector(".segmented-control-indicator")).toBeNull()
  })

  describe("selection", () => {
    it("starts on defaultValue and moves on click when uncontrolled", () => {
      renderControl({ defaultValue: "day" })
      expect(radio("Day")).toHaveAttribute("aria-checked", "true")
      fireEvent.click(radio("Week"))
      expect(radio("Week")).toHaveAttribute("aria-checked", "true")
      expect(radio("Day")).toHaveAttribute("aria-checked", "false")
    })

    it("reports the value then the event", () => {
      const onValueChange = vi.fn()
      renderControl({ defaultValue: "day", onChange: onValueChange })
      fireEvent.click(radio("Month"))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0][0]).toBe("month")
      expect(onValueChange.mock.calls[0][1]).toMatchObject({ type: "click" })
    })

    it("does not report the item that is already selected", () => {
      const onValueChange = vi.fn()
      renderControl({ defaultValue: "day", onChange: onValueChange })
      fireEvent.click(radio("Day"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("follows value and does not move by itself when controlled", () => {
      const onValueChange = vi.fn()
      const { rerender } = renderControl({
        value: "day",
        onChange: onValueChange,
      })
      fireEvent.click(radio("Week"))
      expect(onValueChange).toHaveBeenCalledWith("week", expect.anything())
      expect(radio("Day")).toHaveAttribute("aria-checked", "true")
      rerender(
        <SegmentedControl
          accessibilityLabel="View"
          value="week"
          onChange={onValueChange}
        >
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      )
      expect(radio("Week")).toHaveAttribute("aria-checked", "true")
    })
  })

  describe("marker", () => {
    it("places the marker on the selected item", () => {
      const { container } = renderControl({ defaultValue: "week" })
      const marker = container.querySelector(".segmented-control-indicator")
      expect(marker).toHaveAttribute("aria-hidden", "true")
      expect(group().style.getPropertyValue("--segmented-control-count")).toBe(
        "3"
      )
      expect(group().style.getPropertyValue("--segmented-control-index")).toBe(
        "1"
      )
    })

    it("moves the marker with the selection", () => {
      renderControl({ defaultValue: "day" })
      fireEvent.click(radio("Month"))
      expect(group().style.getPropertyValue("--segmented-control-index")).toBe(
        "2"
      )
    })

    it("keeps the style given by the caller", () => {
      renderControl({ defaultValue: "day", style: { width: 300 } })
      expect(group()).toHaveStyle({ width: "300px" })
      expect(group().style.getPropertyValue("--segmented-control-count")).toBe(
        "3"
      )
    })
  })

  describe("disabled", () => {
    it("dims the marker when the selected item is disabled", () => {
      const { container } = renderControl({
        defaultValue: "day",
        disabled: true,
      })
      expect(
        container.querySelector(".segmented-control-indicator")
      ).toHaveAttribute("data-disabled", "true")
    })

    it("does not dim the marker when the selected item is enabled", () => {
      const { container } = renderControl({ defaultValue: "day" })
      expect(
        container.querySelector(".segmented-control-indicator")
      ).not.toHaveAttribute("data-disabled")
    })

    it("turns every item off", () => {
      const onValueChange = vi.fn()
      renderControl({
        defaultValue: "day",
        disabled: true,
        onChange: onValueChange,
      })
      expect(group()).toHaveAttribute("aria-disabled", "true")
      screen
        .getAllByRole("radio")
        .forEach((item) => expect(item).toBeDisabled())
      fireEvent.click(radio("Week"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("turns one item off", () => {
      const onValueChange = vi.fn()
      render(
        <SegmentedControl
          accessibilityLabel="View"
          defaultValue="day"
          onChange={onValueChange}
        >
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week" disabled>
            Week
          </SegmentedControlItem>
        </SegmentedControl>
      )
      expect(radio("Week")).toBeDisabled()
      expect(radio("Day")).not.toBeDisabled()
      fireEvent.click(radio("Week"))
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe("keyboard", () => {
    it("gives the tab stop to the selected item only", () => {
      renderControl({ defaultValue: "week" })
      expect(radio("Week")).toHaveAttribute("tabindex", "0")
      expect(radio("Day")).toHaveAttribute("tabindex", "-1")
      expect(radio("Month")).toHaveAttribute("tabindex", "-1")
    })

    it("gives the tab stop to the first enabled item without selection", () => {
      render(
        <SegmentedControl accessibilityLabel="View">
          <SegmentedControlItem value="day" disabled>
            Day
          </SegmentedControlItem>
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
        </SegmentedControl>
      )
      expect(radio("Week")).toHaveAttribute("tabindex", "0")
      expect(radio("Day")).toHaveAttribute("tabindex", "-1")
    })

    it("selects and focuses the next item with the right arrow, looping", () => {
      renderControl({ defaultValue: "month" })
      fireEvent.keyDown(radio("Month"), { key: "ArrowRight" })
      expect(radio("Day")).toHaveAttribute("aria-checked", "true")
      expect(radio("Day")).toHaveFocus()
    })

    it("selects the previous item with the left arrow, looping", () => {
      renderControl({ defaultValue: "day" })
      fireEvent.keyDown(radio("Day"), { key: "ArrowLeft" })
      expect(radio("Month")).toHaveAttribute("aria-checked", "true")
    })

    it("reaches the first and last items with Home and End", () => {
      renderControl({ defaultValue: "week" })
      fireEvent.keyDown(radio("Week"), { key: "End" })
      expect(radio("Month")).toHaveAttribute("aria-checked", "true")
      fireEvent.keyDown(radio("Month"), { key: "Home" })
      expect(radio("Day")).toHaveAttribute("aria-checked", "true")
    })

    it("skips disabled items", () => {
      render(
        <SegmentedControl accessibilityLabel="View" defaultValue="day">
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
          <SegmentedControlItem value="week" disabled>
            Week
          </SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
      )
      fireEvent.keyDown(radio("Day"), { key: "ArrowRight" })
      expect(radio("Month")).toHaveAttribute("aria-checked", "true")
    })

    it("ignores other keys", () => {
      const onValueChange = vi.fn()
      renderControl({ defaultValue: "day", onChange: onValueChange })
      fireEvent.keyDown(radio("Day"), { key: "a" })
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe("forwarded props", () => {
    it("forwards id, className, ref and testId", () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <SegmentedControl
          ref={ref}
          id="control-id"
          className="custom"
          testId="control"
        >
          <SegmentedControlItem value="day">Day</SegmentedControlItem>
        </SegmentedControl>
      )
      expect(screen.getByTestId("control")).toBe(ref.current)
      expect(group()).toHaveAttribute("id", "control-id")
      expect(group()).toHaveClass("custom")
    })

    it("forwards the item props", () => {
      const ref = createRef<HTMLButtonElement>()
      render(
        <SegmentedControl accessibilityLabel="View">
          <SegmentedControlItem
            ref={ref}
            value="day"
            id="item-id"
            testId="item"
            className="custom-item"
            accessibilityLabel="Daily"
            style={{ width: 120 }}
          >
            D
          </SegmentedControlItem>
        </SegmentedControl>
      )
      expect(screen.getByTestId("item")).toBe(ref.current)
      expect(radio("Daily")).toHaveAttribute("id", "item-id")
      expect(radio("Daily")).toHaveClass("custom-item")
      expect(radio("Daily")).toHaveStyle({ width: "120px" })
    })
  })

  it("throws when an item is outside a control", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() =>
      render(<SegmentedControlItem value="day">Day</SegmentedControlItem>)
    ).toThrow("SegmentedControlItem must be inside a SegmentedControl")
    error.mockRestore()
  })
})
