import { fireEvent, render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { CardGroupAddOn } from "./cardGroupAddOn.native"

it.each([
  ["start", "flex-start"],
  ["center", "center"],
  ["end", "flex-end"],
] as const)("aligns %s", async (align, justifyContent) => {
  await render(
    <CardGroupAddOn testId="addon" align={align}>
      <Text>Badge</Text>
    </CardGroupAddOn>
  )
  expect(screen.getByTestId("addon")).toHaveStyle({
    justifyContent,
    alignItems: "center",
  })
  expect(screen.getByText("Badge")).toBeTruthy()
})

it("offsets half of its measured height so it straddles the card edge", async () => {
  await render(
    <CardGroupAddOn testId="addon">
      <Text>Badge</Text>
    </CardGroupAddOn>
  )
  await fireEvent(screen.getByTestId("addon"), "layout", {
    nativeEvent: { layout: { x: 0, y: 0, width: 100, height: 40 } },
  })
  expect(screen.getByTestId("addon")).toHaveStyle({
    marginTop: -20,
    marginBottom: -20,
  })
})

it("reuses the overlap style until its measured height changes", async () => {
  const { rerender } = await render(
    <CardGroupAddOn testId="addon">
      <Text>Badge</Text>
    </CardGroupAddOn>
  )
  const initialStyle = screen.getByTestId("addon").props.style[2]
  await rerender(
    <CardGroupAddOn testId="addon">
      <Text>Updated</Text>
    </CardGroupAddOn>
  )
  expect(screen.getByTestId("addon").props.style[2]).toBe(initialStyle)
  await fireEvent(screen.getByTestId("addon"), "layout", {
    nativeEvent: { layout: { x: 0, y: 0, width: 100, height: 20 } },
  })
  expect(screen.getByTestId("addon")).toHaveStyle({
    marginTop: -10,
    marginBottom: -10,
  })
  expect(screen.getByTestId("addon").props.style[2]).not.toBe(initialStyle)
})

it("defaults to center and lets the caller style win", async () => {
  await render(
    <CardGroupAddOn testId="addon" style={{ zIndex: 5 }}>
      <Text>Badge</Text>
    </CardGroupAddOn>
  )
  expect(screen.getByTestId("addon")).toHaveStyle({
    justifyContent: "center",
    zIndex: 5,
  })
})
