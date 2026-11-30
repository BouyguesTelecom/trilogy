import { fireEvent, render, screen } from "@testing-library/react-native"
import { Linking, Text } from "react-native"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext.native"
import { BreadcrumbItem } from "./breadcrumbItem.native"

it("underlines normal links and opens their URL", async () => {
  const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined)
  await render(
    <BreadcrumbItem href="https://example.com" testId="item" id="item">
      Home
    </BreadcrumbItem>
  )
  const item = screen.getByRole("link", { name: "Home" })
  expect(item.props.nativeID).toBe("item")
  expect(item).toHaveStyle({ textDecorationLine: "underline" })
  await fireEvent.press(item)
  expect(open).toHaveBeenCalledWith("https://example.com")
  open.mockRestore()
})

it("does not underline an active item and follows the theme", async () => {
  await render(
    <TrilogyContextProvider mode="dark">
      <BreadcrumbItem active testId="current">
        Here
      </BreadcrumbItem>
    </TrilogyContextProvider>
  )
  expect(screen.getByTestId("current")).toHaveStyle({
    textDecorationLine: "none",
    color: theme.colors.dark.colorPrimary,
  })
  expect(screen.getByTestId("current").props.accessibilityState.selected).toBe(
    true
  )
})

it("passes href to a provided router component", async () => {
  const Router = ({
    href,
    children,
  }: {
    href: string
    children: React.ReactNode
  }) => (
    <Text testID="router">
      {href}
      {children}
    </Text>
  )
  await render(
    <BreadcrumbItem href="/inside" routerLink={Router}>
      Inside
    </BreadcrumbItem>
  )
  expect(screen.getByTestId("router")).toHaveTextContent("/insideInside")
})

it("keeps caller styles last", async () => {
  await render(
    <BreadcrumbItem active testId="item" style={{ color: "red" }}>
      Here
    </BreadcrumbItem>
  )
  expect(screen.getByTestId("item")).toHaveStyle({
    color: "red",
    textDecorationLine: "none",
  })
})
