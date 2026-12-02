import { screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { renderPopoverNative as render } from "../../../../tests/renderPopoverNative"
import { Popover } from "../popover.native"
import { PopoverContent } from "./popoverContent.native"

it("renders nothing while closed", async () => {
  await render(
    <Popover>
      <PopoverContent testId="panel">
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  expect(screen.queryByTestId("panel")).toBeNull()
})

it("shows a themed white panel with its content when open", async () => {
  await render(
    <Popover defaultOpen>
      <PopoverContent testId="panel">
        <Text>Details</Text>
      </PopoverContent>
    </Popover>
  )
  expect(screen.getByText("Details")).toBeTruthy()
  expect(screen.getByTestId("panel")).toHaveStyle({
    position: "absolute",
    backgroundColor: expect.any(String),
  })
})
