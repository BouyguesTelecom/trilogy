import { fireEvent, render, screen } from "@testing-library/react-native"
import type { TestInstance } from "test-renderer"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext"
import { AccordionHeader } from "../header/accordionHeader.native"
import { AccordionItem } from "../item/accordionItem.native"
import { AccordionBody } from "./accordionBody.native"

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

it("reveals the body after the item is opened", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader>Details</AccordionHeader>
      <AccordionBody testId="body">Content</AccordionBody>
    </AccordionItem>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Details" }))
  expect(screen.getByTestId("body")).toHaveTextContent("Content")
  expect(screen.getByTestId("body")).toHaveStyle({
    paddingHorizontal: theme.spacings.spacingMd,
    paddingBottom: theme.spacings.spacingMd,
  })
})

it("uses dark text and preserves a caller padding override", async () => {
  await render(
    <TrilogyContextProvider mode="dark">
      <AccordionItem defaultOpen>
        <AccordionHeader>Details</AccordionHeader>
        <AccordionBody testId="body" style={{ paddingBottom: 4 }}>
          Content
        </AccordionBody>
      </AccordionItem>
    </TrilogyContextProvider>
  )
  expect(screen.getByTestId("body")).toHaveStyle({ paddingBottom: 4 })
  expect(screen.getByText("Content")).toHaveStyle({
    color: theme.colors.dark.colorPrimary,
    fontSize: theme.fonts.fontSizeBase,
  })
})

const collapseOf = (body: TestInstance): TestInstance => {
  let node = body.parent as TestInstance
  while (typeof node.type !== "string") node = node.parent as TestInstance
  return node
}

it("expands and collapses the body to its measured height", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader>Details</AccordionHeader>
      <AccordionBody testId="body">Content</AccordionBody>
    </AccordionItem>
  )
  const body = screen.getByTestId("body", { includeHiddenElements: true })
  await fireEvent(body, "layout", { nativeEvent: { layout: { height: 80 } } })
  expect(collapseOf(body)).toHaveStyle({
    height: 0,
    opacity: 0,
    overflow: "hidden",
  })
  await fireEvent.press(screen.getByRole("button", { name: "Details" }))
  expect(collapseOf(body)).toHaveStyle({ height: 80, opacity: 1 })
  await fireEvent.press(screen.getByRole("button", { name: "Details" }))
  expect(collapseOf(body)).toHaveStyle({ height: 0, opacity: 0 })
})

it("starts fully expanded when the item is open by default", async () => {
  await render(
    <AccordionItem defaultOpen>
      <AccordionHeader>Details</AccordionHeader>
      <AccordionBody testId="body">Content</AccordionBody>
    </AccordionItem>
  )
  const body = screen.getByTestId("body", { includeHiddenElements: true })
  await fireEvent(body, "layout", { nativeEvent: { layout: { height: 42.2 } } })
  expect(collapseOf(body)).toHaveStyle({ height: 43, opacity: 1 })
})

it("hides a closed body from assistive technology and exposes it when open", async () => {
  await render(
    <AccordionItem>
      <AccordionHeader>Details</AccordionHeader>
      <AccordionBody testId="body">Content</AccordionBody>
    </AccordionItem>
  )
  expect(
    screen.getByTestId("body", { includeHiddenElements: true }).props
      .accessibilityElementsHidden
  ).toBe(true)
  await fireEvent.press(screen.getByRole("button", { name: "Details" }))
  expect(
    screen.getByTestId("body", { includeHiddenElements: true }).props
      .accessibilityElementsHidden
  ).toBe(false)
})
