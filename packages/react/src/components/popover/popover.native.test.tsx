import { act, fireEvent, screen } from "@testing-library/react-native"
import { BackHandler, Pressable, Text, View } from "react-native"

import { renderOverlayNative as render } from "../../../tests/renderOverlayNative"
import { Button } from "../button/button.native"
import { PopoverContent } from "./content/popoverContent.native"
import { Popover } from "./popover.native"
import { PopoverTrigger } from "./trigger/popoverTrigger.native"

it("opens from a text trigger and toggles closed", async () => {
  const change = jest.fn()
  await render(
    <Popover onOpenChange={change}>
      <PopoverTrigger>Open Popover</PopoverTrigger>
      <PopoverContent>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  expect(screen.queryByText("Details")).toBeNull()
  await fireEvent.press(screen.getByRole("button", { name: "Open Popover" }))
  expect(screen.getByText("Details")).toBeTruthy()
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
  await fireEvent.press(screen.getByRole("button", { name: "Open Popover" }))
  expect(screen.queryByText("Details")).toBeNull()
  expect(change.mock.calls).toEqual([
    [true, expect.anything()],
    [false, expect.anything()],
  ])
})

it("clones an element trigger and keeps its own handler", async () => {
  const press = jest.fn()
  await render(
    <Popover>
      <PopoverTrigger>
        <Pressable testID="trigger" onPress={press}>
          <Text>Actions</Text>
        </Pressable>
      </PopoverTrigger>
      <PopoverContent>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  await fireEvent.press(screen.getByTestId("trigger"))
  expect(press).toHaveBeenCalledTimes(1)
  expect(screen.getByText("Details")).toBeTruthy()
})

it("opens when the trigger child is a Trilogy Button", async () => {
  await render(
    <Popover>
      <PopoverTrigger>
        <Button testId="trigger-button">Open</Button>
      </PopoverTrigger>
      <PopoverContent>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  await fireEvent.press(screen.getByTestId("trigger-button"))
  expect(screen.getByText("Details")).toBeTruthy()
})

it("supports controlled visibility", async () => {
  const change = jest.fn()
  await render(
    <Popover open onOpenChange={change}>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Open" }))
  expect(change).toHaveBeenCalledWith(false, expect.anything())
  expect(screen.getByText("Details")).toBeTruthy()
})

it("closes on Android back and unsubscribes when closed", async () => {
  const remove = jest.fn()
  const add = jest
    .spyOn(BackHandler, "addEventListener")
    .mockReturnValue({ remove })
  const change = jest.fn()
  await render(
    <Popover defaultOpen onOpenChange={change}>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  const handler = add.mock.calls[0]?.[1] as () => boolean
  await act(async () => {
    expect(handler()).toBe(true)
  })
  expect(change).toHaveBeenCalledWith(false, undefined)
  expect(remove).toHaveBeenCalled()
  add.mockRestore()
})

it("forwards common props to the root and panel", async () => {
  await render(
    <Popover id="root" testId="root" style={{ opacity: 0.5 }} defaultOpen>
      <PopoverTrigger>Open</PopoverTrigger>
      <PopoverContent id="panel" testId="panel" style={{ opacity: 0.4 }}>
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  expect(screen.getByTestId("root").props.nativeID).toBe("root")
  expect(screen.getByTestId("root")).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByTestId("panel").props.nativeID).toBe("panel")
  expect(screen.getByTestId("panel")).toHaveStyle({ opacity: 0.4 })
})

it("renders above a clipping parent", async () => {
  await render(
    <View style={{ height: 40, overflow: "hidden" }}>
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <Text>Outside</Text>
        </PopoverContent>
      </Popover>
    </View>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Open" }))
  expect(screen.getByText("Outside")).toBeTruthy()
})
