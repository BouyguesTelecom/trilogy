import { act, fireEvent, render, screen } from "@testing-library/react-native"
import { BackHandler, Pressable, Text } from "react-native"

import { Dropdown } from "./dropdown.native"
import { DropdownGroup } from "./group/dropdownGroup.native"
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
        <DropdownGroup>
          <DropdownItem onSelect={select}>Edit</DropdownItem>
          <DropdownItem disabled>Disabled</DropdownItem>
        </DropdownGroup>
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
  expect(change.mock.calls).toEqual([[true], [false]])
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
  expect(change).toHaveBeenCalledWith(false)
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
    expect(change).toHaveBeenCalledWith(false)
  } finally {
    listener.mockRestore()
  }
})
