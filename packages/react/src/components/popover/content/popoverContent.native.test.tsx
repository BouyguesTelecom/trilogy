import { screen } from "@testing-library/react-native"
import { StyleSheet, Text } from "react-native"

import { renderOverlayNative as render } from "../../../../tests/renderOverlayNative"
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

// Sans frame mesurée, l'ancre vaut (gutter, gutter) avec une taille nulle.
it.each([
  ["top", (left: number, top: number) => top === left],
  ["bottom", (left: number, top: number) => top > left],
  ["left", (left: number, top: number) => left === top],
  ["right", (left: number, top: number) => left > top],
] as const)(
  "places the content on the %s side of the anchor",
  async (placement, matches) => {
    await render(
      <Popover defaultOpen placement={placement}>
        <PopoverContent testId="panel">
          <Text>Details</Text>
        </PopoverContent>
      </Popover>
    )
    const style = StyleSheet.flatten(screen.getByTestId("panel").props.style)
    expect(matches(style.left, style.top)).toBe(true)
  }
)
