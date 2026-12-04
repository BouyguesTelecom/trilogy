import type { ComponentProps } from "react"
import { fireEvent, render, screen } from "@testing-library/react-native"

import { SegmentedControlItem } from "./item/segmentedControlItem.native"
import { SegmentedControl } from "./segmentedControl.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }
const radio = (name: string) => screen.getByRole("radio", { name })
const marker = () => screen.getByTestId("segmented-control-indicator", hidden)
const layout = async (width: number) =>
  fireEvent(screen.getByTestId("segmented-control-track"), "layout", {
    nativeEvent: { layout: { width, height: 40, x: 0, y: 0 } },
  })

type Props = Partial<ComponentProps<typeof SegmentedControl>>

const control = (props: Props) => (
  <SegmentedControl accessibilityLabel="View" testId="control" {...props}>
    <SegmentedControlItem value="day" accessibilityLabel="Day">
      Day
    </SegmentedControlItem>
    <SegmentedControlItem value="week" accessibilityLabel="Week">
      Week
    </SegmentedControlItem>
    <SegmentedControlItem value="month" accessibilityLabel="Month">
      Month
    </SegmentedControlItem>
  </SegmentedControl>
)

const renderControl = (props: Props) => render(control(props))

// The mocked animated style only reads the position again on the next render.
const settle = async (props: Props) => {
  await screen.rerender(control(props))
}

describe("SegmentedControl native", () => {
  it("renders a labelled radiogroup of radio items", async () => {
    await renderControl({ defaultValue: "day" })
    expect(screen.getByTestId("control").props.accessibilityRole).toBe(
      "radiogroup"
    )
    expect(screen.getByTestId("control").props.accessibilityLabel).toBe("View")
    expect(screen.getAllByRole("radio")).toHaveLength(3)
  })

  it("selects nothing without a value", async () => {
    await renderControl({})
    screen
      .getAllByRole("radio")
      .forEach((item) =>
        expect(item.props.accessibilityState).toMatchObject({ checked: false })
      )
    await layout(188)
    expect(flatten(marker())).toMatchObject({ opacity: 0 })
  })

  describe("selection", () => {
    it("moves on press when uncontrolled", async () => {
      await renderControl({ defaultValue: "day" })
      expect(radio("Day").props.accessibilityState).toMatchObject({
        checked: true,
      })
      await fireEvent.press(radio("Week"))
      expect(radio("Week").props.accessibilityState).toMatchObject({
        checked: true,
      })
      expect(radio("Day").props.accessibilityState).toMatchObject({
        checked: false,
      })
    })

    it("reports the value then the event", async () => {
      const onValueChange = jest.fn()
      await renderControl({ defaultValue: "day", onChange: onValueChange })
      await fireEvent.press(radio("Month"))
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange.mock.calls[0][0]).toBe("month")
      expect(onValueChange.mock.calls[0]).toHaveLength(2)
    })

    it("does not report the item that is already selected", async () => {
      const onValueChange = jest.fn()
      await renderControl({ defaultValue: "day", onChange: onValueChange })
      await fireEvent.press(radio("Day"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("follows value when controlled", async () => {
      const onValueChange = jest.fn()
      const { rerender } = await renderControl({
        value: "day",
        onChange: onValueChange,
      })
      await fireEvent.press(radio("Week"))
      expect(onValueChange).toHaveBeenCalledWith("week", expect.anything())
      expect(radio("Day").props.accessibilityState).toMatchObject({
        checked: true,
      })
      await rerender(
        <SegmentedControl accessibilityLabel="View" value="week">
          <SegmentedControlItem value="day" accessibilityLabel="Day">
            Day
          </SegmentedControlItem>
          <SegmentedControlItem value="week" accessibilityLabel="Week">
            Week
          </SegmentedControlItem>
        </SegmentedControl>
      )
      expect(radio("Week").props.accessibilityState).toMatchObject({
        checked: true,
      })
    })
  })

  describe("marker", () => {
    it("sizes the marker from the measured width and the gap", async () => {
      await renderControl({ defaultValue: "day" })
      await layout(188)
      // (188 - 2 gaps of 4) / 3 items
      expect(flatten(marker())).toMatchObject({ width: 60, opacity: 1 })
    })

    it("places the marker on the selected item", async () => {
      await renderControl({ defaultValue: "week" })
      await layout(188)
      await settle({ defaultValue: "week" })
      expect(flatten(marker()).transform).toEqual([{ translateX: 64 }])
    })

    it("moves the marker with the selection", async () => {
      await renderControl({ defaultValue: "day" })
      await layout(188)
      await fireEvent.press(radio("Month"))
      await settle({ defaultValue: "day" })
      expect(flatten(marker()).transform).toEqual([{ translateX: 128 }])
    })
  })

  describe("disabled", () => {
    it("keeps the selected item readable and dims its marker", async () => {
      await renderControl({ defaultValue: "day", disabled: true })
      await layout(188)
      expect(flatten(marker())).toMatchObject({ opacity: 0.6 })
      expect(flatten(radio("Day"))).not.toHaveProperty("backgroundColor")
      expect(flatten(radio("Week"))).toHaveProperty("backgroundColor")
    })

    it("turns every item off", async () => {
      const onValueChange = jest.fn()
      await renderControl({
        defaultValue: "day",
        disabled: true,
        onChange: onValueChange,
      })
      expect(screen.getByTestId("control").props.accessibilityState).toEqual({
        disabled: true,
      })
      screen.getAllByRole("radio").forEach((item) =>
        expect(item.props.accessibilityState).toMatchObject({
          disabled: true,
        })
      )
      await fireEvent.press(radio("Week"))
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it("turns one item off", async () => {
      const onValueChange = jest.fn()
      await render(
        <SegmentedControl
          accessibilityLabel="View"
          defaultValue="day"
          onChange={onValueChange}
        >
          <SegmentedControlItem value="day" accessibilityLabel="Day">
            Day
          </SegmentedControlItem>
          <SegmentedControlItem value="week" accessibilityLabel="Week" disabled>
            Week
          </SegmentedControlItem>
        </SegmentedControl>
      )
      expect(radio("Week").props.accessibilityState).toMatchObject({
        disabled: true,
      })
      await fireEvent.press(radio("Week"))
      expect(onValueChange).not.toHaveBeenCalled()
    })
  })

  describe("item content", () => {
    it("wraps the text in both layers and hides the duplicate", async () => {
      await renderControl({ defaultValue: "day" })
      expect(screen.getAllByText("Day", hidden)).toHaveLength(2)
      expect(screen.getAllByText("Day")).toHaveLength(1)
    })

    it("keeps elements that are not text as they are", async () => {
      const { Text } = jest.requireActual("react-native")
      await render(
        <SegmentedControl accessibilityLabel="View" defaultValue="day">
          <SegmentedControlItem value="day" accessibilityLabel="Day">
            <Text testID="custom">Day</Text>
          </SegmentedControlItem>
        </SegmentedControl>
      )
      expect(screen.getAllByTestId("custom", hidden)).toHaveLength(2)
    })
  })

  it("forwards testId, id and style", async () => {
    await renderControl({ id: "control-id", style: { width: 240 } })
    expect(screen.getByTestId("control").props.nativeID).toBe("control-id")
    expect(flatten(screen.getByTestId("control"))).toMatchObject({ width: 240 })
  })

  it("throws when an item is outside a control", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {})
    await expect(
      render(<SegmentedControlItem value="day">Day</SegmentedControlItem>)
    ).rejects.toThrow("SegmentedControlItem must be inside a SegmentedControl")
    error.mockRestore()
  })
})
