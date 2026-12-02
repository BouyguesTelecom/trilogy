import { fireEvent, render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { PopoverContent } from "../content/popoverContent.native"
import { Popover } from "../popover.native"
import { PopoverTrigger } from "../trigger/popoverTrigger.native"
import { PopoverPortalProvider } from "./popoverPortalProvider.native"

it("renders its children in a root view with common props", async () => {
  await render(
    <PopoverPortalProvider id="root" testId="root" style={{ opacity: 0.5 }}>
      <Text>App</Text>
    </PopoverPortalProvider>
  )
  expect(screen.getByText("App")).toBeTruthy()
  expect(screen.getByTestId("root").props.nativeID).toBe("root")
  expect(screen.getByTestId("root")).toHaveStyle({ opacity: 0.5 })
})

it("closes an open popover on a touch outside its frames", async () => {
  const change = jest.fn()
  await render(
    <PopoverPortalProvider testId="root">
      <Popover defaultOpen onOpenChange={change}>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>
          <Text>Details</Text>
        </PopoverContent>
      </Popover>
    </PopoverPortalProvider>
  )
  await fireEvent(screen.getByTestId("root"), "touchStartCapture", {
    nativeEvent: { pageX: 500, pageY: 500 },
  })
  expect(change).toHaveBeenCalledWith(false)
  expect(screen.queryByText("Details")).toBeNull()
})

it("requires the provider to render a Popover", async () => {
  const error = jest.spyOn(console, "error").mockImplementation(() => {})
  await expect(
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
      </Popover>
    )
  ).rejects.toThrow("Wrap the app root with PopoverPortalProvider")
  error.mockRestore()
})
