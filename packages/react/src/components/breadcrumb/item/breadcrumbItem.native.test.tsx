import { fireEvent, render, screen } from "@testing-library/react-native"
import { Linking, Text } from "react-native"

import { theme } from "../../../constants/theme"
import { TrilogyContextProvider } from "../../../contexts/trilogyContext.native"
import { BreadcrumbItem } from "./breadcrumbItem.native"

it("names an icon-only action", async () => {
  await render(
    <BreadcrumbItem onClick={jest.fn()} accessibilityLabel="Home">
      <Text>⌂</Text>
    </BreadcrumbItem>
  )
  expect(screen.getByRole("button", { name: "Home" })).toBeTruthy()
})

it("reports button presses and leaves plain text static", async () => {
  const onClick = jest.fn()
  const { rerender } = await render(
    <BreadcrumbItem onClick={onClick}>Back</BreadcrumbItem>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Back" }))
  expect(onClick).toHaveBeenCalledWith(expect.anything())
  await rerender(<BreadcrumbItem>Back</BreadcrumbItem>)
  expect(screen.queryByRole("button")).toBeNull()
})

it("calls onClick before navigation and respects cancellation", async () => {
  const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined)
  const onClick = jest.fn((event) => event.preventDefault())
  let prevented = false
  const event = {
    preventDefault: () => {
      prevented = true
    },
    isDefaultPrevented: () => prevented,
    nativeEvent: {},
  }
  await render(
    <BreadcrumbItem href="https://example.com" onClick={onClick}>
      Home
    </BreadcrumbItem>
  )
  await fireEvent(screen.getByRole("link", { name: "Home" }), "press", event)
  expect(onClick).toHaveBeenCalledTimes(1)
  expect(onClick).toHaveBeenCalledWith(event)
  expect(open).not.toHaveBeenCalled()
  open.mockRestore()
})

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

it("forwards router press events and updates the callback", async () => {
  const first = jest.fn()
  const second = jest.fn()
  const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined)
  const Router = ({
    children,
    onPress,
  }: {
    children: React.ReactNode
    onPress?: () => void
  }) => (
    <Text accessibilityRole="link" onPress={onPress}>
      {children}
    </Text>
  )
  const { rerender } = await render(
    <BreadcrumbItem href="/inside" routerLink={Router} onClick={first}>
      Inside
    </BreadcrumbItem>
  )
  await fireEvent.press(screen.getByRole("link", { name: "Inside" }))
  expect(first).toHaveBeenCalledWith(expect.anything())
  expect(open).not.toHaveBeenCalled()
  await rerender(
    <BreadcrumbItem href="/inside" routerLink={Router} onClick={second}>
      Inside
    </BreadcrumbItem>
  )
  await fireEvent.press(screen.getByRole("link", { name: "Inside" }))
  expect(second).toHaveBeenCalledWith(expect.anything())
  open.mockRestore()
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
