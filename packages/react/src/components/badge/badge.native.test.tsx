import { fireEvent, render, screen } from "@testing-library/react-native"
import { StyleSheet, Text, View } from "react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Badge } from "./badge.native"
import { BadgePlacement } from "./badge.types"

it("calls onClick with a press event and an accessible name", async () => {
  const onClick = jest.fn()
  const event = { nativeEvent: { pageX: 12, pageY: 24 } }
  await render(
    <Badge
      label={<Text>5</Text>}
      accessibilityLabel="Notifications"
      onClick={onClick}
    >
      <View testID="target" />
    </Badge>
  )
  await fireEvent.press(
    screen.getByRole("button", { name: "Notifications" }),
    event
  )
  expect(onClick).toHaveBeenCalledTimes(1)
  expect(onClick).toHaveBeenCalledWith(
    expect.objectContaining({
      nativeEvent: expect.objectContaining(event.nativeEvent),
    })
  )
  expect(screen.getByTestId("target")).toBeTruthy()
})

it("renders standalone labels including zero and applies styles", async () => {
  const { rerender } = await render(<Badge testId="badge" label={0} />)
  expect(screen.getByText("0")).toBeTruthy()
  expect(
    StyleSheet.flatten(screen.getByTestId("badge").props.style)
  ).toMatchObject({
    height: theme.spacings.spacingLg,
    backgroundColor: theme.colors.light.backgroundSecondary,
  })
  await rerender(<Badge label={<Text>Icon</Text>} />)
  expect(screen.getByText("Icon")).toBeTruthy()
})
it("updates the label, size, background and theme", async () => {
  const { rerender } = await render(
    <TrilogyContextProvider mode="light">
      <Badge label="Old" />
    </TrilogyContextProvider>
  )
  await rerender(
    <TrilogyContextProvider mode="dark">
      <Badge size="small" background="brand" label="New" />
    </TrilogyContextProvider>
  )
  expect(screen.queryByText("Old")).toBeNull()
  expect(StyleSheet.flatten(screen.getByText("New").props.style)).toMatchObject(
    {
      fontSize: theme.fonts.fontSizeXs,
      color: theme.colors.dark.colorInverse,
    }
  )
})
it.each(Object.values(BadgePlacement))(
  "positions the badge at %s",
  async (placement) => {
    await render(
      <Badge testId="wrapper" placement={placement} label="5">
        <View testID="target" />
      </Badge>
    )
    const wrapper = screen.getByTestId("wrapper")
    expect(screen.getByTestId("target")).toBeTruthy()
    const badge = screen.getByText("5").parent
    expect(badge).toBeTruthy()
    const style = StyleSheet.flatten(badge!.props.style)
    expect(style.position).toBe("absolute")
    expect(placement.startsWith("top") ? style.top : style.bottom).toBe(0)
    expect(placement.endsWith("left") ? style.left : style.right).toBe(0)
    expect(wrapper.children).toHaveLength(2)
  }
)
it("keeps caller style on the badge", async () => {
  await render(
    <Badge testId="badge" label="5" style={{ backgroundColor: "red" }} />
  )
  expect(
    StyleSheet.flatten(screen.getByTestId("badge").props.style).backgroundColor
  ).toBe("red")
})

it("updates mixed wrapped children and label", async () => {
  const { rerender } = await render(
    <Badge label="Old">
      Hello
      <View testID="target" />
    </Badge>
  )
  expect(screen.getByText("Hello")).toBeTruthy()
  await rerender(
    <Badge label="New">
      Updated
      <View testID="target" />
    </Badge>
  )
  expect(screen.queryByText("Old")).toBeNull()
  expect(screen.getByText("New")).toBeTruthy()
  expect(screen.getByText("Updated")).toBeTruthy()
})
