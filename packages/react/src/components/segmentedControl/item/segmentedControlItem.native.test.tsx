import { fireEvent, render, screen } from "@testing-library/react-native"

import { SegmentedControl } from "../segmentedControl.native"
import { SegmentedControlItem } from "./segmentedControlItem.native"

describe("SegmentedControlItem native", () => {
  it("renders a radio that reflects the selection", async () => {
    await render(
      <SegmentedControl defaultValue="a">
        <SegmentedControlItem value="a" accessibilityLabel="A">
          A
        </SegmentedControlItem>
        <SegmentedControlItem value="b" accessibilityLabel="B">
          B
        </SegmentedControlItem>
      </SegmentedControl>
    )
    expect(
      screen.getByRole("radio", { name: "A" }).props.accessibilityState
    ).toEqual({ checked: true, disabled: false })
    expect(
      screen.getByRole("radio", { name: "B" }).props.accessibilityState
    ).toEqual({ checked: false, disabled: false })
  })

  it("selects its own value on press", async () => {
    const onValueChange = jest.fn()
    await render(
      <SegmentedControl defaultValue="a" onValueChange={onValueChange}>
        <SegmentedControlItem value="a" accessibilityLabel="A">
          A
        </SegmentedControlItem>
        <SegmentedControlItem value="b" accessibilityLabel="B">
          B
        </SegmentedControlItem>
      </SegmentedControl>
    )
    await fireEvent.press(screen.getByRole("radio", { name: "B" }))
    expect(onValueChange).toHaveBeenCalledWith("b", expect.anything())
  })
})
