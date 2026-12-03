import { fireEvent, render, screen } from "@testing-library/react-native"
import { Pressable, Text } from "react-native"

import { Dropdown } from "../dropdown/dropdown.native"
import { DropdownMenu } from "../dropdown/menu/dropdownMenu.native"
import { DropdownTrigger } from "../dropdown/trigger/dropdownTrigger.native"
import { PopoverContent } from "../popover/content/popoverContent.native"
import { Popover } from "../popover/popover.native"
import { PopoverTrigger } from "../popover/trigger/popoverTrigger.native"
import { OverlayPortalProvider } from "./overlayPortalProvider.native"

const touchOutside = () =>
  fireEvent(screen.getByTestId("root"), "touchStartCapture", {
    nativeEvent: { pageX: 500, pageY: 500 },
  })

it("renders its children in a root view with common props", async () => {
  await render(
    <OverlayPortalProvider id="root" testId="root" style={{ opacity: 0.5 }}>
      <Text>App</Text>
    </OverlayPortalProvider>
  )
  expect(screen.getByText("App")).toBeTruthy()
  expect(screen.getByTestId("root").props.nativeID).toBe("root")
  expect(screen.getByTestId("root")).toHaveStyle({ opacity: 0.5 })
})

it("closes an open Popover on a touch outside its frames", async () => {
  const change = jest.fn()
  await render(
    <OverlayPortalProvider testId="root">
      <Popover defaultOpen onOpenChange={change}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <Text>Details</Text>
        </PopoverContent>
      </Popover>
    </OverlayPortalProvider>
  )
  await touchOutside()
  expect(change).toHaveBeenCalledWith(false, expect.anything())
  expect(screen.queryByText("Details")).toBeNull()
})

it("serves a Dropdown and a Popover from the same provider", async () => {
  const popoverChange = jest.fn()
  const dropdownChange = jest.fn()
  await render(
    <OverlayPortalProvider testId="root">
      <Dropdown defaultOpen onOpenChange={dropdownChange}>
        <DropdownTrigger>
          <Pressable>
            <Text>Actions</Text>
          </Pressable>
        </DropdownTrigger>
        <DropdownMenu>
          <Text>Menu</Text>
        </DropdownMenu>
      </Dropdown>
      <Popover defaultOpen onOpenChange={popoverChange}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <Text>Details</Text>
        </PopoverContent>
      </Popover>
    </OverlayPortalProvider>
  )
  expect(screen.getByText("Menu")).toBeTruthy()
  expect(screen.getByText("Details")).toBeTruthy()
  await touchOutside()
  expect(dropdownChange).toHaveBeenCalledWith(false, expect.anything())
  expect(popoverChange).toHaveBeenCalledWith(false, expect.anything())
})

it("requires the provider to render a Popover or a Dropdown", async () => {
  const error = jest.spyOn(console, "error").mockImplementation(() => {})
  await expect(
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
      </Popover>
    )
  ).rejects.toThrow("Wrap the app root with OverlayPortalProvider")
  error.mockRestore()
})
