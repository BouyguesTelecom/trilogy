import { fireEvent, render, screen } from "@testing-library/react-native"
import type { TestInstance } from "test-renderer"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext"
import { AccordionItem } from "../item/accordionItem.native"
import { AccordionHeader } from "./accordionHeader.native"

jest.mock("react-native-reanimated", () => {
  const mock = jest.requireActual(
    "../../../../tests/mocks/reactNativeReanimated"
  )
  return {
    ...mock,
    __esModule: true,
    useSharedValue: mock.useReactiveSharedValue,
  }
})

it("hides the decorative icon from accessibility and rotates it on open and close", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader testId="header">Details</AccordionHeader>
    </AccordionItem>
  )
  const header = screen.getByTestId("header")
  const wrapper = header.children.at(-1) as TestInstance
  expect(wrapper.props.accessibilityElementsHidden).toBe(true)
  expect(wrapper.props.importantForAccessibility).toBe("no-hide-descendants")
  await fireEvent.press(header)
  expect(wrapper).toHaveStyle({ transform: [{ rotate: "180deg" }] })
  await fireEvent.press(header)
  expect(wrapper).not.toHaveStyle({ transform: [{ rotate: "180deg" }] })
})

it("does not rotate the icon when the item is disabled", async () => {
  await render(
    <AccordionItem disabled>
      <AccordionHeader testId="header">Details</AccordionHeader>
    </AccordionItem>
  )
  const header = screen.getByTestId("header")
  await fireEvent.press(header)
  expect(header.children.at(-1) as TestInstance).not.toHaveStyle({
    transform: [{ rotate: "180deg" }],
  })
})

it("exposes and toggles the expanded accessibility state", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader accessibilityLabel="Details">Label</AccordionHeader>
    </AccordionItem>
  )
  const button = screen.getByRole("button", { name: "Details" })
  expect(
    screen.getByRole("button", { name: "Details", expanded: false })
  ).toBeTruthy()
  await fireEvent.press(button)
  expect(
    screen.getByRole("button", { name: "Details", expanded: true })
  ).toBeTruthy()
})

it("uses the theme's bold font weight for a plain text header", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader>Details</AccordionHeader>
    </AccordionItem>
  )
  expect(screen.getByText("Details")).toHaveStyle({
    fontFamily: theme.fonts.fontFamilyPrimary,
    fontSize: theme.fonts.fontSizeBase,
    fontWeight: "700",
    color: theme.colors.light.colorPrimary,
  })
})

it("keeps the item unpadded and makes the padded header interactive", async () => {
  await render(
    <AccordionItem testId="item">
      <AccordionHeader testId="header">Details</AccordionHeader>
    </AccordionItem>
  )
  expect(screen.getByTestId("item").props.style).not.toContainEqual(
    expect.objectContaining({ padding: theme.spacings.spacingMd })
  )
  expect(screen.getByTestId("header")).toHaveStyle({
    padding: theme.spacings.spacingMd,
  })
  await fireEvent.press(screen.getByTestId("header"))
  expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
})

it("keeps caller header styles last", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader testId="header" style={{ padding: 4 }}>
        Details
      </AccordionHeader>
    </AccordionItem>
  )
  expect(screen.getByTestId("header")).toHaveStyle({ padding: 4 })
})

it("uses the dark theme for disabled header text", async () => {
  await render(
    <TrilogyContextProvider mode="dark">
      <AccordionItem disabled>
        <AccordionHeader>Disabled</AccordionHeader>
      </AccordionItem>
    </TrilogyContextProvider>
  )
  expect(screen.getByText("Disabled")).toHaveStyle({
    color: theme.colors.dark.colorDisabled,
    fontSize: theme.fonts.fontSizeBase,
  })
})
