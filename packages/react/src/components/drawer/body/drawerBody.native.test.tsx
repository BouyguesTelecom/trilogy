import { fireEvent, render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { DrawerBody } from "./drawerBody.native"

it("uses themed padding and forwards styles", async () => {
  await render(
    <DrawerBody testId="body" style={{ opacity: 0.5 }}>
      <Text>Body</Text>
    </DrawerBody>
  )
  expect(screen.getByTestId("body")).toHaveStyle({
    opacity: 0.5,
    flexShrink: 1,
    minHeight: 0,
  })
  expect(screen.getByText("Body")).toBeTruthy()
  await fireEvent(screen.getByTestId("body"), "layout", {
    nativeEvent: { layout: { height: 20, width: 200, x: 0, y: 0 } },
  })
  await fireEvent(screen.getByTestId("body"), "layout", {
    nativeEvent: { layout: { height: 200, width: 200, x: 0, y: 0 } },
  })
  expect(screen.getByTestId("body")).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByText("Body")).toBeTruthy()
})
