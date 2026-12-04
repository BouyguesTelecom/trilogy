import { render, screen } from "@testing-library/react-native"
import { View } from "react-native"

import { Breadcrumb } from "./breadcrumb.native"
import { BreadcrumbItem } from "./item/breadcrumbItem.native"

it("renders items in order with a decorative separator and forwards common props", async () => {
  await render(
    <Breadcrumb testId="path" id="nav" style={{ opacity: 0.5 }}>
      <BreadcrumbItem>Home</BreadcrumbItem>
      <BreadcrumbItem active>Here</BreadcrumbItem>
    </Breadcrumb>
  )
  const path = screen.getByTestId("path")
  expect(path.props.nativeID).toBe("nav")
  expect(path).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByText("Home")).toBeTruthy()
  expect(screen.getByText("Here")).toBeTruthy()
  expect(path.children).toHaveLength(3)
  expect(path.children[1]).toHaveProperty(
    "props.importantForAccessibility",
    "no-hide-descendants"
  )
  expect(screen.getByText("›", { includeHiddenElements: true })).toBeTruthy()
})

it("keeps items accessible with a named navigation container", async () => {
  await render(
    <Breadcrumb testId="path" accessibilityLabel="Fil d’Ariane">
      <BreadcrumbItem href="https://example.com">Accueil</BreadcrumbItem>
      <BreadcrumbItem active>Page</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(screen.getByTestId("path").props.accessibilityLabel).toBe(
    "Fil d’Ariane"
  )
  expect(screen.getByRole("link", { name: "Accueil" })).toBeTruthy()
  expect(screen.getByText("Page").props.accessibilityState.selected).toBe(true)
})

it("does not render a separator for a single item", async () => {
  await render(
    <Breadcrumb testId="path">
      <BreadcrumbItem>Home</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(screen.getByTestId("path").children).toHaveLength(1)
})

it("renders custom nodes and can hide the separator", async () => {
  const { rerender } = await render(
    <Breadcrumb testId="path" separator={<View testID="icon" />}>
      <BreadcrumbItem>One</BreadcrumbItem>
      <BreadcrumbItem>Two</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(
    screen.getByTestId("icon", { includeHiddenElements: true }).parent?.props
      .importantForAccessibility
  ).toBe("no-hide-descendants")
  await rerender(
    <Breadcrumb testId="path" separator={null}>
      <BreadcrumbItem>One</BreadcrumbItem>
      <BreadcrumbItem>Two</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(screen.getByTestId("path").children).toHaveLength(2)
})

it("updates memoized items and separator when props change", async () => {
  const { rerender } = await render(
    <Breadcrumb separator="/">
      <BreadcrumbItem>One</BreadcrumbItem>
      <BreadcrumbItem>Two</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(screen.getByText("/", { includeHiddenElements: true })).toBeTruthy()
  await rerender(
    <Breadcrumb separator="-">
      <BreadcrumbItem>First</BreadcrumbItem>
      <BreadcrumbItem>Last</BreadcrumbItem>
    </Breadcrumb>
  )
  expect(screen.getByText("First")).toBeTruthy()
  expect(screen.getByText("-", { includeHiddenElements: true })).toBeTruthy()
  expect(screen.queryByText("/", { includeHiddenElements: true })).toBeNull()
})
