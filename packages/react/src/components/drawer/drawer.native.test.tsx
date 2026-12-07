import {
  act,
  fireEvent,
  render as renderNative,
  screen,
} from "@testing-library/react-native"
import { BackHandler, Dimensions, StyleSheet, Text } from "react-native"
import { cancelAnimation } from "react-native-reanimated"
import { SafeAreaInsetsContext } from "react-native-safe-area-context"

import { panGestures } from "../../../tests/mocks/reactNativeGestureHandler"
import { renderOverlayNative as render } from "../../../tests/renderOverlayNative"
import { DrawerBody } from "./body/drawerBody.native"
import { DrawerClose } from "./close/drawerClose.native"
import { DrawerContent } from "./content/drawerContent.native"
import { Drawer } from "./drawer.native"
import { DrawerHeader } from "./header/drawerHeader.native"
import { DrawerTitle } from "./title/drawerTitle.native"
import { DrawerTrigger } from "./trigger/drawerTrigger.native"

it("opens and closes on Native", async () => {
  const change = jest.fn()
  await render(
    <Drawer
      side="right"
      draggable
      snapPoints={[0.25, 0.5, 1]}
      onChange={change}
    >
      <DrawerTrigger>Open drawer</DrawerTrigger>
      <DrawerContent>
        <Text>Drawer content</Text>
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  await fireEvent.press(screen.getByRole("button", { name: "Open drawer" }))
  expect(screen.getByText("Drawer content")).toBeTruthy()
  await fireEvent.press(screen.getByRole("button", { name: "Close" }))
  expect(change.mock.calls).toEqual([
    [true, expect.anything()],
    [false, expect.anything()],
  ])
})

it("closes from Android back", async () => {
  const remove = jest.fn()
  const subscription = jest
    .spyOn(BackHandler, "addEventListener")
    .mockReturnValue({ remove })
  const change = jest.fn()
  await render(
    <Drawer defaultOpen side="bottom" onChange={change}>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <Text>Content</Text>
      </DrawerContent>
    </Drawer>
  )
  const handler = subscription.mock.calls[0]?.[1] as () => boolean
  await act(async () => expect(handler()).toBe(true))
  expect(change).toHaveBeenCalledWith(false, undefined)
  subscription.mockRestore()
})

it("keeps the drawer open when the backdrop is locked and closes from its action", async () => {
  const onClose = jest.fn()
  await render(
    <Drawer defaultOpen unClosable onClose={onClose}>
      <DrawerContent>
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  const backdrop = screen.getByLabelText("Close drawer", {
    includeHiddenElements: true,
  })
  expect(backdrop.props.accessible).toBe(false)
  await fireEvent.press(backdrop)
  expect(onClose).not.toHaveBeenCalled()
  await fireEvent.press(screen.getByRole("button", { name: "Close" }))
  expect(onClose).toHaveBeenCalledWith(expect.anything())
})

it("updates the native snap position from a pan gesture", async () => {
  await render(
    <Drawer defaultOpen draggable snapPoints={[0.25, 0.5, 1]}>
      <DrawerContent testId="drawer">
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  expect(screen.getByTestId("drawer").props.role).toBe("dialog")
  expect(screen.getByTestId("drawer").props.accessibilityRole).toBeUndefined()
  expect(screen.getByTestId("drawer").props.accessibilityViewIsModal).toBe(true)
  expect(screen.getByTestId("drawer").props.accessibilityActions).toEqual([
    { name: "increment" },
    { name: "decrement" },
  ])
  const pan = panGestures.last as {
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
  }
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: -400 })
    pan.onDeactivate({ translationY: -400 })
  })
  expect(screen.getByTestId("drawer")).toBeTruthy()
})

it("gives the bottom drawer priority until the largest snap point", async () => {
  const tree = () => (
    <Drawer defaultOpen draggable snapPoints={[0.25, 0.5]}>
      <DrawerContent testId="drawer">
        <DrawerHeader>
          <Text>Header</Text>
        </DrawerHeader>
        <DrawerBody>
          <Text>Long content</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
  const { container, rerender } = await renderNative(tree())
  const pan = panGestures.last
  expect(pan?.enabled).toBe(true)
  expect(
    container.queryAll((node) => node.props.requireToFail === pan).length
  ).toBeGreaterThan(0)
  const gesture = pan as {
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
  }
  await act(async () => {
    gesture.onBegin()
    gesture.onUpdate({ translationY: -10000 })
    gesture.onDeactivate({ translationY: -10000 })
  })
  await rerender(tree())
  const expandedPan = panGestures.last
  expect(
    container.queryAll((node) => node.props.requireToFail === expandedPan)
      .length
  ).toBeGreaterThan(0)
  expect(expandedPan?.activeOffsetY).toBe(10)
  expect(expandedPan?.failOffsetY).toBe(-10)
  expect(screen.getByText("Long content")).toBeTruthy()
})

it("hands a downward swipe to the drawer only when the body is at the top", async () => {
  const onClose = jest.fn()
  const { container } = await renderNative(
    <Drawer defaultOpen draggable snapPoints={[0.25, 1]} onClose={onClose}>
      <DrawerContent testId="drawer">
        <DrawerBody>
          <Text>Long content</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
  const scroll = container.queryAll(
    (node) => typeof node.props.onScroll === "function"
  )[0]
  await fireEvent(scroll, "scroll", {
    nativeEvent: { contentOffset: { y: 120 } },
  })
  await fireEvent(screen.getByTestId("drawer"), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  })
  expect(
    container.queryAll((node) => node.props.block === panGestures.last).length
  ).toBeGreaterThan(0)
  await fireEvent(scroll, "scroll", {
    nativeEvent: { contentOffset: { y: 0 } },
  })
  const pan = panGestures.last as {
    activeOffsetY: number
    failOffsetY: number
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
  }
  expect(pan.activeOffsetY).toBe(10)
  expect(pan.failOffsetY).toBe(-10)
  expect(
    container.queryAll((node) => node.props.requireToFail === pan).length
  ).toBeGreaterThan(0)
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: 10000 })
    pan.onDeactivate({ translationY: 10000 })
  })
  expect(onClose).toHaveBeenCalledWith(undefined)
})

it("keeps body scrolling available without snap points", async () => {
  const { container } = await renderNative(
    <Drawer defaultOpen draggable>
      <DrawerContent>
        <DrawerBody>
          <Text>Long content</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
  expect(
    container.queryAll((node) => node.props.block === panGestures.last).length
  ).toBeGreaterThan(0)
})

it("allows dismissal from the body at the top with a single snap point", async () => {
  const onClose = jest.fn()
  const { container } = await renderNative(
    <Drawer defaultOpen draggable snapPoints={[1]} onClose={onClose}>
      <DrawerContent>
        <DrawerBody>
          <Text>Content</Text>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
  const pan = panGestures.last as {
    activeOffsetY: number
    failOffsetY: number
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
  }
  expect(pan.activeOffsetY).toBe(10)
  expect(pan.failOffsetY).toBe(-10)
  expect(
    container.queryAll((node) => node.props.requireToFail === pan).length
  ).toBeGreaterThan(0)
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: 10000 })
    pan.onDeactivate({ translationY: 10000 })
  })
  expect(onClose).toHaveBeenCalledWith(undefined)
})

it.each(["left", "right"] as const)(
  "distinguishes horizontal drags from vertical scrolling on %s",
  async (side) => {
    const { container } = await renderNative(
      <Drawer defaultOpen draggable side={side} snapPoints={[0.25, 0.5]}>
        <DrawerContent>
          <DrawerBody>
            <Text>Long content</Text>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    )
    const pan = panGestures.last
    expect(pan?.activeOffsetX).toEqual([-10, 10])
    expect(pan?.failOffsetY).toEqual([-10, 10])
    expect(
      container.queryAll((node) => node.props.requireToFail === pan).length
    ).toBeGreaterThan(0)
  }
)

it("requests close after dragging past the smallest snap point", async () => {
  const onClose = jest.fn()
  await render(
    <Drawer defaultOpen draggable onClose={onClose} snapPoints={[0.25, 0.5, 1]}>
      <DrawerContent>
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  const pan = panGestures.last as {
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
  }
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: 10000 })
    pan.onDeactivate({ translationY: 10000 })
  })
  expect(onClose).toHaveBeenCalledWith(undefined)
})

it("disables the pan recognizer when draggable is false", async () => {
  await render(
    <Drawer defaultOpen draggable={false}>
      <DrawerContent>
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  expect(panGestures.last?.enabled).toBe(false)
})

it("disables the pan recognizer by default", async () => {
  await render(
    <Drawer defaultOpen>
      <DrawerContent>
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  expect(panGestures.last?.enabled).toBe(false)
})

it("keeps the minimum snap size while dragging beyond it", async () => {
  const tree = () => (
    <Drawer open draggable snapPoints={[0.25, 0.5, 1]}>
      <DrawerContent testId="drawer">
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  const { rerender } = await render(tree())
  const pan = panGestures.last as {
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
  }
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: 10000 })
  })
  await rerender(tree())
  const style = StyleSheet.flatten(screen.getByTestId("drawer").props.style)
  expect(style.height).toBeGreaterThan(0)
  expect(style.transform[0].translateY).toBeGreaterThan(0)
})

it("starts at the first valid point and resets only on reopening", async () => {
  jest.mocked(cancelAnimation).mockClear()
  const tree = (open: boolean, points: number[]) => (
    <Drawer open={open} draggable snapPoints={points}>
      <DrawerContent testId="drawer">
        <DrawerClose />
      </DrawerContent>
    </Drawer>
  )
  const points = [0.5, 0.25, 1]
  const { rerender } = await renderNative(tree(true, points))
  const initial = StyleSheet.flatten(screen.getByTestId("drawer").props.style)
    .height as number
  expect(initial).toBeGreaterThan(0)
  const pan = panGestures.last as {
    onBegin: () => void
    onUpdate: (event: { translationY: number }) => void
    onDeactivate: (event: { translationY: number }) => void
    onFinalize: (event: { canceled: boolean }) => void
  }
  await act(async () => {
    pan.onBegin()
    pan.onUpdate({ translationY: -10000 })
    pan.onDeactivate({ translationY: -10000 })
  })
  await rerender(tree(true, [...points]))
  expect(
    StyleSheet.flatten(screen.getByTestId("drawer").props.style).height
  ).toBeCloseTo(initial * 2)
  const reordered = [0.25, 0.5, 1]
  await rerender(tree(true, reordered))
  expect(cancelAnimation).not.toHaveBeenCalled()
  expect(
    StyleSheet.flatten(screen.getByTestId("drawer").props.style).height
  ).toBeCloseTo(initial * 2)
  await rerender(tree(false, reordered))
  expect(cancelAnimation).toHaveBeenCalledWith(
    expect.objectContaining({ value: 1 })
  )
  expect(cancelAnimation).toHaveBeenCalledTimes(1)
  const frozenSnap = jest.mocked(cancelAnimation).mock.calls[0][0]
  await act(async () => pan.onFinalize({ canceled: true }))
  expect(frozenSnap.value).toBe(1)
  await rerender(tree(true, reordered))
  await rerender(tree(true, [...reordered]))
  expect(
    StyleSheet.flatten(screen.getByTestId("drawer").props.style).height
  ).toBeCloseTo(initial / 2)
  expect(points).toEqual([0.5, 0.25, 1])
})

it("uses the first valid snap point in array order on Native", async () => {
  await render(
    <Drawer defaultOpen snapPoints={[0, NaN, 0.75, 0.25]}>
      <DrawerContent testId="drawer" />
    </Drawer>
  )
  const size = StyleSheet.flatten(
    screen.getByTestId("drawer").props.style
  ).height
  expect(size).toBeGreaterThan(0)
  const { height } = Dimensions.get("window")
  expect(size).toBe(height * 0.75)
})

it.each([
  [
    "top",
    { paddingTop: 50, paddingBottom: 0, paddingLeft: 10, paddingRight: 20 },
  ],
  [
    "bottom",
    { paddingTop: 0, paddingBottom: 30, paddingLeft: 10, paddingRight: 20 },
  ],
  [
    "left",
    { paddingTop: 50, paddingBottom: 30, paddingLeft: 10, paddingRight: 0 },
  ],
  [
    "right",
    { paddingTop: 50, paddingBottom: 30, paddingLeft: 0, paddingRight: 20 },
  ],
] as const)("keeps the %s drawer inside safe areas", async (side, expected) => {
  await renderNative(
    <SafeAreaInsetsContext.Provider
      value={{ top: 50, bottom: 30, left: 10, right: 20 }}
    >
      <Drawer defaultOpen side={side} snapPoints={[0.25, 1]}>
        <DrawerContent testId="drawer" />
      </Drawer>
    </SafeAreaInsetsContext.Provider>
  )
  expect(screen.getByTestId("drawer")).toHaveStyle(expected)
})

it("protects both vertical edges at full height and allows style overrides", async () => {
  await renderNative(
    <SafeAreaInsetsContext.Provider
      value={{ top: 50, bottom: 30, left: 0, right: 0 }}
    >
      <Drawer defaultOpen side="bottom" snapPoints={[1]}>
        <DrawerContent testId="drawer" style={{ paddingBottom: 42 }} />
      </Drawer>
    </SafeAreaInsetsContext.Provider>
  )
  expect(screen.getByTestId("drawer")).toHaveStyle({
    paddingTop: 50,
    paddingBottom: 42,
  })
})

it("updates the safe area after rotation without changing the snap", async () => {
  const tree = (top: number, bottom: number) => (
    <SafeAreaInsetsContext.Provider value={{ top, bottom, left: 0, right: 0 }}>
      <Drawer open side="top" snapPoints={[0.25, 0.5]}>
        <DrawerContent testId="drawer" />
      </Drawer>
    </SafeAreaInsetsContext.Provider>
  )
  const { rerender } = await renderNative(tree(50, 30))
  expect(screen.getByTestId("drawer")).toHaveStyle({ paddingTop: 50 })
  const size = StyleSheet.flatten(
    screen.getByTestId("drawer").props.style
  ).height
  await rerender(tree(20, 10))
  expect(screen.getByTestId("drawer")).toHaveStyle({
    paddingTop: 20,
    height: size,
  })
})

it("allows the title and close action to wrap in a narrow drawer", async () => {
  await renderNative(
    <Drawer defaultOpen side="left" snapPoints={[0.25]}>
      <DrawerContent>
        <DrawerHeader testId="header">
          <DrawerTitle testId="title">Hello</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  )
  expect(screen.getByTestId("header")).toHaveStyle({ flexWrap: "wrap" })
  expect(screen.getByTestId("title")).toHaveStyle({ maxWidth: "100%" })
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy()
})
