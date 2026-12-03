import { act, fireEvent, screen } from "@testing-library/react-native"
import { BackHandler, StyleSheet, Text, View } from "react-native"

import { renderOverlayNative as render } from "../../../tests/renderOverlayNative"
import { Button } from "../button/button.native"
import { TooltipContent } from "./content/tooltipContent.native"
import { Tooltip } from "./tooltip.native"
import { TooltipTrigger } from "./trigger/tooltipTrigger.native"

const longPress = async (target: string, ms = 500) => {
  await fireEvent(screen.getByText(target), "touchStart")
  await act(async () => {
    jest.advanceTimersByTime(ms)
  })
}

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

it("opens on a long press of a text trigger", async () => {
  const change = jest.fn()
  await render(
    <Tooltip onOpenChange={change}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
  await longPress("Hover me")
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
  expect(change).toHaveBeenCalledWith(true, undefined)
})

it("does not open when the touch ends before the long press delay", async () => {
  await render(
    <Tooltip>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await fireEvent(screen.getByText("Hover me"), "touchStart")
  await act(async () => {
    jest.advanceTimersByTime(200)
  })
  await fireEvent(screen.getByText("Hover me"), "touchEnd")
  await act(async () => {
    jest.advanceTimersByTime(600)
  })
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
})

it("opens from an element trigger such as a Trilogy Button", async () => {
  await render(
    <Tooltip>
      <TooltipTrigger>
        <Button testId="button">Action</Button>
      </TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await longPress("Action")
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
})

it("supports controlled visibility and defaultOpen", async () => {
  const change = jest.fn()
  await render(
    <Tooltip open={false} onOpenChange={change}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await longPress("Hover me")
  expect(change).toHaveBeenCalledWith(true, undefined)
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
})

it("shows defaultOpen content and closes on a touch outside", async () => {
  const change = jest.fn()
  await render(
    <Tooltip defaultOpen onOpenChange={change}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
  await fireEvent(
    screen.getByTestId("overlay-portal-root"),
    "touchStartCapture",
    { nativeEvent: { pageX: 900, pageY: 900 } }
  )
  expect(change).toHaveBeenCalledWith(false, expect.anything())
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
})

it("closes on Android back", async () => {
  const remove = jest.fn()
  const add = jest
    .spyOn(BackHandler, "addEventListener")
    .mockReturnValue({ remove })
  const change = jest.fn()
  await render(
    <Tooltip defaultOpen onOpenChange={change}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  const handler = add.mock.calls[0]?.[1] as () => boolean
  await act(async () => {
    expect(handler()).toBe(true)
  })
  expect(change).toHaveBeenCalledWith(false, undefined)
  expect(remove).toHaveBeenCalled()
  add.mockRestore()
})

it("renders the content with a background, an inverse text and an arrow", async () => {
  await render(
    <Tooltip defaultOpen>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent testId="content">Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  const content = StyleSheet.flatten(screen.getByTestId("content").props.style)
  expect(content.backgroundColor).toEqual(expect.any(String))
  const text = StyleSheet.flatten(screen.getByText("Lorem ipsum").props.style)
  expect(text.color).toEqual(expect.any(String))
  const arrow = StyleSheet.flatten(
    screen.getByTestId("content-arrow").props.style
  )
  expect(arrow.borderBottomColor).toBe(content.backgroundColor)
})

it.each([
  ["bottom", "borderBottomColor"],
  ["top", "borderTopColor"],
  ["right", "borderRightColor"],
  ["left", "borderLeftColor"],
] as const)(
  "draws the %s arrow with the background color",
  async (placement, colorKey) => {
    await render(
      <Tooltip defaultOpen placement={placement}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent testId="content" background="success">
          Lorem ipsum
        </TooltipContent>
      </Tooltip>
    )
    const content = StyleSheet.flatten(
      screen.getByTestId("content").props.style
    )
    const arrow = StyleSheet.flatten(
      screen.getByTestId("content-arrow").props.style
    )
    expect(arrow[colorKey]).toBe(content.backgroundColor)
  }
)

// Sans frame mesurée, l'ancre vaut (gutter, gutter) avec une taille nulle.
it.each([
  ["top", (left: number, top: number) => top === left],
  ["bottom", (left: number, top: number) => top > left],
  ["left", (left: number, top: number) => left === top],
  ["right", (left: number, top: number) => left > top],
] as const)(
  "places the content on the %s side of the trigger",
  async (placement, matches) => {
    await render(
      <Tooltip defaultOpen placement={placement}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent testId="content">Lorem ipsum</TooltipContent>
      </Tooltip>
    )
    const style = StyleSheet.flatten(screen.getByTestId("content").props.style)
    expect(matches(style.left, style.top)).toBe(true)
  }
)

it("forwards common props to the root and the content", async () => {
  await render(
    <Tooltip id="root" testId="root" style={{ opacity: 0.5 }} defaultOpen>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent id="label" testId="content" style={{ opacity: 0.4 }}>
        <View>
          <Text>Custom</Text>
        </View>
      </TooltipContent>
    </Tooltip>
  )
  expect(screen.getByTestId("root").props.nativeID).toBe("root")
  expect(screen.getByTestId("root")).toHaveStyle({ opacity: 0.5 })
  expect(screen.getByTestId("content").props.nativeID).toBe("label")
  expect(screen.getByTestId("content")).toHaveStyle({ opacity: 0.4 })
})

it("uses delay as the long-press duration", async () => {
  await render(
    <Tooltip delay={1000}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await longPress("Hover me", 999)
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
  await act(async () => {
    jest.advanceTimersByTime(1)
  })
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
})

it("closes by itself after the timeout and reports it", async () => {
  const change = jest.fn()
  await render(
    <Tooltip timeout={2000} onOpenChange={change}>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await longPress("Hover me")
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
  await act(async () => {
    jest.advanceTimersByTime(1999)
  })
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
  await act(async () => {
    jest.advanceTimersByTime(1)
  })
  expect(screen.queryByText("Lorem ipsum")).toBeNull()
  expect(change.mock.calls).toEqual([
    [true, undefined],
    [false, undefined],
  ])
})

it("keeps the content open without a timeout", async () => {
  await render(
    <Tooltip defaultOpen>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Lorem ipsum</TooltipContent>
    </Tooltip>
  )
  await act(async () => {
    jest.advanceTimersByTime(60000)
  })
  expect(screen.getByText("Lorem ipsum")).toBeTruthy()
})
