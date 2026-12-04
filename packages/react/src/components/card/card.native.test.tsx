import { fireEvent, render, screen } from "@testing-library/react-native"
import { Image, Linking, StyleSheet, Text } from "react-native"

import { theme } from "../../constants/theme"
import { Card } from "./card.native"
import { CardOrientation, CardVariant } from "./card.types"
import { CardContent } from "./content/cardContent.native"
import { CardImage } from "./image/cardImage.native"

it("exposes an accessible action and forwards the press event", async () => {
  const onClick = jest.fn()
  await render(
    <Card onClick={onClick} accessibilityLabel="Open details">
      <CardContent>Details</CardContent>
    </Card>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Open details" }))
  expect(onClick).toHaveBeenCalledWith(expect.anything())
})

it("opens links unless the consumer cancels the event", async () => {
  const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined)
  const onClick = jest.fn()
  const { rerender } = await render(
    <Card
      href="https://example.com"
      onClick={onClick}
      accessibilityLabel="Details"
    >
      <Text>Details</Text>
    </Card>
  )
  await fireEvent.press(screen.getByRole("link", { name: "Details" }))
  expect(onClick).toHaveBeenCalledWith(expect.anything())
  expect(openURL).toHaveBeenCalledWith("https://example.com")
  openURL.mockClear()
  let prevented = false
  const event = {
    nativeEvent: {},
    preventDefault: () => {
      prevented = true
    },
    isDefaultPrevented: () => prevented,
  }
  await rerender(
    <Card
      href="https://example.com"
      onClick={(e) => e.preventDefault()}
      accessibilityLabel="Details"
    >
      <Text>Details</Text>
    </Card>
  )
  await fireEvent(screen.getByRole("link", { name: "Details" }), "press", event)
  expect(openURL).not.toHaveBeenCalled()
  openURL.mockRestore()
})

it("keeps the default radius and adds no padding without helpers", async () => {
  await render(
    <Card testId="card">
      <Text>Content</Text>
    </Card>
  )
  const style = StyleSheet.flatten(screen.getByTestId("card").props.style)
  expect(style.borderRadius).toBe(theme.radius.radiusLg)
  expect(style.padding).toBeUndefined()
})

it.each([
  ["full", theme.radius.radiusFull],
  ["md", theme.radius.radiusMd],
  ["sm", theme.radius.radiusSm],
  ["none", theme.radius.radiusNone],
] as const)(
  "overrides only the radius with the %s token",
  async (borderRadius, expected) => {
    await render(
      <Card testId="card" borderRadius={borderRadius}>
        <Text>Content</Text>
      </Card>
    )
    const style = StyleSheet.flatten(screen.getByTestId("card").props.style)
    expect(style.borderRadius).toBe(expected)
    expect(style.padding).toBeUndefined()
    expect(style.overflow).toBe("hidden")
  }
)

it.each([
  ["xxxl", theme.spacings.spacingXxxl],
  ["md", theme.spacings.spacingMd],
  ["xs", theme.spacings.spacingXs],
  ["none", theme.spacings.spacingNone],
] as const)(
  "adds the %s padding without changing the radius",
  async (padding, expected) => {
    await render(
      <Card testId="card" padding={padding}>
        <Text>Content</Text>
      </Card>
    )
    const style = StyleSheet.flatten(screen.getByTestId("card").props.style)
    expect(style.padding).toBe(expected)
    expect(style.borderRadius).toBe(theme.radius.radiusLg)
  }
)

it("does not change the padding of its CardContent", async () => {
  await render(
    <Card padding="xs">
      <CardContent testId="content">Content</CardContent>
    </Card>
  )
  const style = StyleSheet.flatten(screen.getByTestId("content").props.style)
  expect(style.padding).toBe(theme.spacings.spacingMd)
})

it("keeps the caller style after the helpers", async () => {
  await render(
    <Card
      testId="card"
      borderRadius="sm"
      padding="lg"
      style={{ borderRadius: 3 }}
    >
      <Text>Content</Text>
    </Card>
  )
  const style = StyleSheet.flatten(screen.getByTestId("card").props.style)
  expect(style.borderRadius).toBe(3)
  expect(style.padding).toBe(theme.spacings.spacingLg)
})

it("keeps the caller style after the radius helper", async () => {
  await render(
    <Card testId="card" borderRadius="sm" style={{ borderRadius: 3 }}>
      <Text>Content</Text>
    </Card>
  )
  const style = StyleSheet.flatten(screen.getByTestId("card").props.style)
  expect(style.borderRadius).toBe(3)
})

it.each([
  [CardOrientation.vertical, "column"],
  [CardOrientation.horizontal, "row"],
] as const)("lays out %s cards as a %s", async (orientation, flexDirection) => {
  await render(
    <Card testId="card" orientation={orientation}>
      <Text>Content</Text>
    </Card>
  )
  expect(screen.getByTestId("card")).toHaveStyle({ flexDirection })
})

it("defaults to a vertical card", async () => {
  await render(
    <Card testId="card">
      <Text>Content</Text>
    </Card>
  )
  expect(screen.getByTestId("card")).toHaveStyle({ flexDirection: "column" })
})

it("shares the horizontal orientation with its image and content", async () => {
  // The size lookup never resolves, so the image has no ratio yet.
  jest
    .spyOn(Image, "getSize")
    .mockImplementation((() => {}) as unknown as typeof Image.getSize)
  await render(
    <Card orientation={CardOrientation.horizontal}>
      <CardContent testId="content">Content</CardContent>
      <CardImage testId="image" src="https://example.com/a.png" alt="A" />
    </Card>
  )
  expect(screen.getByTestId("content")).toHaveStyle({ flex: 1 })
  expect(screen.getByTestId("image")).toHaveStyle({ flex: 1 })
  expect(
    StyleSheet.flatten(screen.getByTestId("image").props.style).aspectRatio
  ).toBeUndefined()
  jest.restoreAllMocks()
})

it.each([
  [CardVariant.shadow, "boxShadow"],
  [CardVariant.outlined, "boxShadow"],
  [CardVariant.accentStart, "boxShadow"],
] as const)("renders content with the %s variant", async (variant, key) => {
  await render(
    <Card testId="card" variant={variant}>
      <Text>Content</Text>
    </Card>
  )
  expect(screen.getByText("Content")).toBeTruthy()
  expect(screen.getByTestId("card")).toHaveStyle({ overflow: "hidden" })
  expect(
    StyleSheet.flatten(screen.getByTestId("card").props.style)[key]
  ).toBeTruthy()
})
