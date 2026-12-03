import { act, fireEvent, screen } from "@testing-library/react-native"
import { BackHandler, Pressable, ScrollView, Text, View } from "react-native"

import { renderOverlayNative as render } from "../../../tests/renderOverlayNative"
import { Button } from "../button/button.native"
import { Dropdown } from "./dropdown.native"
import { DropdownItem } from "./item/dropdownItem.native"
import { DropdownMenu } from "./menu/dropdownMenu.native"
import { DropdownSeparator } from "./separator/dropdownSeparator.native"
import { DropdownTrigger } from "./trigger/dropdownTrigger.native"

it("opens, selects an item and closes", async () => {
  const select = jest.fn(),
    change = jest.fn(),
    click = jest.fn()
  await render(
    <Dropdown onClick={click} onOpenChange={change}>
      <DropdownTrigger>
        <Pressable>
          <Text>Actions</Text>
        </Pressable>
      </DropdownTrigger>
      <DropdownMenu>
        <DropdownItem onSelect={select}>Edit</DropdownItem>
        <DropdownItem disabled>Disabled</DropdownItem>
        <DropdownSeparator testId="divider" />
      </DropdownMenu>
    </Dropdown>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Actions" }))
  expect(click).toHaveBeenCalledTimes(1)
  expect(screen.getByTestId("divider")).toBeTruthy()
  expect(
    screen.getByRole("menuitem", { name: "Disabled" }).props.accessibilityState
      .disabled
  ).toBe(true)
  await fireEvent.press(screen.getByRole("menuitem", { name: "Edit" }))
  expect(select).toHaveBeenCalledTimes(1)
  expect(change.mock.calls).toEqual([
    [true, expect.anything()],
    [false, expect.anything()],
  ])
  expect(screen.queryByText("Edit")).toBeNull()
})

it("supports controlled visibility", async () => {
  const change = jest.fn()
  await render(
    <Dropdown open onOpenChange={change}>
      <DropdownTrigger>
        <Pressable>
          <Text>Actions</Text>
        </Pressable>
      </DropdownTrigger>
      <DropdownMenu>
        <DropdownItem active>Open</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
  expect(
    screen.getByRole("menuitem", { name: "Open" }).props.accessibilityState
      .selected
  ).toBe(true)
  await fireEvent.press(screen.getByRole("menuitem", { name: "Open" }))
  expect(change).toHaveBeenCalledWith(false, expect.anything())
  expect(screen.getByText("Open")).toBeTruthy()
})

it("opens when the trigger child is a Trilogy Button", async () => {
  await render(
    <Dropdown>
      <DropdownTrigger>
        <Button testId="trigger-button">Open actions</Button>
      </DropdownTrigger>
      <DropdownMenu>
        <DropdownItem>Action</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )

  await fireEvent.press(screen.getByTestId("trigger-button"))

  expect(screen.getByRole("menuitem", { name: "Action" })).toBeTruthy()
})

it("renders the menu above a clipping parent", async () => {
  await render(
    <View style={{ height: 48, overflow: "hidden" }}>
      <Dropdown>
        <DropdownTrigger>
          <Pressable>
            <Text>Actions in card</Text>
          </Pressable>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Visible outside card</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </View>
  )

  await fireEvent.press(screen.getByRole("button", { name: "Actions in card" }))

  expect(
    screen.getByRole("menuitem", { name: "Visible outside card" })
  ).toBeTruthy()
})

it("dismisses on outside touch while leaving background scrolling available", async () => {
  const change = jest.fn()
  const onScroll = jest.fn()
  await render(
    <View>
      <ScrollView testID="background" onScroll={onScroll}>
        <Text>Page content</Text>
      </ScrollView>
      <Dropdown defaultOpen onOpenChange={change}>
        <DropdownTrigger>
          <Pressable>
            <Text>Actions</Text>
          </Pressable>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </View>
  )

  await fireEvent(
    screen.getByTestId("overlay-portal-root"),
    "touchStartCapture",
    {
      nativeEvent: { pageX: 300, pageY: 500 },
    }
  )
  await fireEvent.scroll(screen.getByTestId("background"), {
    nativeEvent: {
      contentOffset: { x: 0, y: 30 },
      contentSize: { height: 900, width: 300 },
      layoutMeasurement: { height: 400, width: 300 },
    },
  })

  expect(change).toHaveBeenCalledWith(false, expect.anything())
  expect(screen.queryByText("Open")).toBeNull()
  expect(onScroll).toHaveBeenCalled()
})

it("keeps the menu open on outside touch when scrollLock is enabled", async () => {
  const change = jest.fn()
  await render(
    <View>
      <Pressable testID="background">
        <Text>Page content</Text>
      </Pressable>
      <Dropdown defaultOpen scrollLock onOpenChange={change}>
        <DropdownTrigger>
          <Pressable>
            <Text>Actions</Text>
          </Pressable>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </View>
  )

  await fireEvent(
    screen.getByTestId("overlay-portal-root"),
    "touchStartCapture",
    {
      nativeEvent: { pageX: 300, pageY: 500 },
    }
  )

  expect(change).not.toHaveBeenCalledWith(false)
  expect(screen.getByText("Open")).toBeTruthy()
})

it("closes on hardware back and removes its listener", async () => {
  const remove = jest.fn()
  let onBack: Parameters<typeof BackHandler.addEventListener>[1] | undefined
  const listener = jest
    .spyOn(BackHandler, "addEventListener")
    .mockImplementation((_event, handler) => {
      onBack = handler
      return { remove }
    })
  try {
    const change = jest.fn()
    await render(
      <Dropdown defaultOpen onOpenChange={change}>
        <DropdownTrigger>
          <Pressable>
            <Text>Actions</Text>
          </Pressable>
        </DropdownTrigger>
        <DropdownMenu>
          <DropdownItem>Open</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    )
    expect(onBack).toBeDefined()
    let handled: boolean | null | undefined
    await act(() => {
      handled = onBack?.({ type: "hardwareBackPress", timeStamp: 0 })
    })
    expect(handled).toBe(true)
    expect(screen.queryByText("Open")).toBeNull()
    expect(remove).toHaveBeenCalled()
    expect(change).toHaveBeenCalledWith(false, undefined)
  } finally {
    listener.mockRestore()
  }
})
