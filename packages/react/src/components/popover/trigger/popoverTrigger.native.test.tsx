import { fireEvent, screen } from "@testing-library/react-native"
import { Pressable, Text } from "react-native"

import { renderOverlayNative as render } from "../../../../tests/renderOverlayNative"
import { Popover } from "../popover.native"
import { PopoverTrigger } from "./popoverTrigger.native"

it("renders text in a pressable with its themed text style", async () => {
  await render(
    <Popover>
      <PopoverTrigger>Open Popover</PopoverTrigger>
    </Popover>
  )
  const text = screen.getByText("Open Popover")
  expect(text).toHaveStyle({ fontSize: expect.any(Number) })
  await fireEvent.press(screen.getByRole("button", { name: "Open Popover" }))
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
})

it("clones a child element and preserves its props", async () => {
  await render(
    <Popover>
      <PopoverTrigger>
        <Pressable nativeID="trigger" testID="trigger" style={{ opacity: 0.5 }}>
          <Text>Actions</Text>
        </Pressable>
      </PopoverTrigger>
    </Popover>
  )
  expect(screen.getByTestId("trigger").props.nativeID).toBe("trigger")
  expect(screen.getByTestId("trigger")).toHaveStyle({ opacity: 0.5 })
  await fireEvent.press(screen.getByTestId("trigger"))
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
})

it("forwards its ref to the trigger node", async () => {
  const ref = { current: null as unknown }
  await render(
    <Popover>
      <PopoverTrigger ref={ref}>Open</PopoverTrigger>
    </Popover>
  )
  expect(ref.current).toBeTruthy()
})
