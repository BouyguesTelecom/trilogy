import { act, fireEvent, render, screen } from "@testing-library/react-native"

import { panGestures } from "../../../tests/mocks/reactNativeGestureHandler"
import { Slider } from "./slider.native"

// The control is 124px wide and the thumb 24px, so a touch at x maps to (x - 12) %.
const layout = async () => {
  await fireEvent(screen.getByTestId("slider-control"), "layout", {
    nativeEvent: { layout: { width: 124, height: 24, x: 0, y: 0 } },
  })
}
type Pan = {
  enabled: boolean
  minDistance: number
  onBegin: (event: { x: number }) => void
  onUpdate: (event: { x: number }) => void
  onFinalize: () => void
}
const pan = () => panGestures.last as unknown as Pan
const grant = (x: number) => act(() => pan().onBegin({ x }))
const move = (x: number) => act(() => pan().onUpdate({ x }))
const release = () => act(() => pan().onFinalize())
const thumb = (index = 0) => screen.getByTestId(`slider-thumb-${index}`)

it("renders a thumb at the default value with adjustable semantics", async () => {
  await render(
    <Slider testId="slider" id="nav" defaultValue={[33]} label="Volume" />
  )
  expect(screen.getByTestId("slider").props.nativeID).toBe("nav")
  expect(screen.getByText("Volume")).toBeTruthy()
  expect(thumb().props.accessibilityRole).toBe("adjustable")
  expect(thumb().props.accessibilityLabel).toBe("Volume")
  expect(thumb().props.accessibilityValue).toEqual(
    expect.objectContaining({ min: 0, max: 100, now: 33 })
  )
})

it("starts at the minimum and names the thumb with accessibilityLabel", async () => {
  await render(
    <Slider testId="slider" min={10} accessibilityLabel="Quantity" />
  )
  expect(thumb().props.accessibilityValue.now).toBe(10)
  expect(thumb().props.accessibilityLabel).toBe("Quantity")
})

it("renders several thumbs with names and neighbour-bound values", async () => {
  await render(
    <Slider testId="slider" defaultValue={[10, 50, 90]} label="Levels" />
  )
  expect(thumb(0).props.accessibilityLabel).toBe("Levels 1")
  expect(thumb(1).props.accessibilityValue).toEqual(
    expect.objectContaining({ min: 10, max: 90, now: 50 })
  )
  expect(thumb(2).props.accessibilityValue.max).toBe(100)
})

it("uses thumbLabels and getValueText", async () => {
  await render(
    <Slider
      testId="slider"
      defaultValue={[20, 80]}
      label="Price"
      thumbLabels={["Minimum", "Maximum"]}
      getValueText={(value) => `${value} euros`}
    />
  )
  expect(thumb(0).props.accessibilityLabel).toBe("Minimum")
  expect(thumb(0).props.accessibilityValue.text).toBe("20 euros")
})

it("moves with the increment and decrement actions and reports changes and commits", async () => {
  const change = jest.fn()
  const commit = jest.fn()
  await render(
    <Slider
      testId="slider"
      defaultValue={[50]}
      label="Volume"
      onValueChange={change}
      onValueCommit={commit}
    />
  )
  await fireEvent(thumb(), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  })
  expect(change).toHaveBeenLastCalledWith([51], expect.anything())
  expect(commit).toHaveBeenLastCalledWith([51], expect.anything())
  await fireEvent(thumb(), "accessibilityAction", {
    nativeEvent: { actionName: "decrement" },
  })
  expect(thumb().props.accessibilityValue.now).toBe(50)
  await fireEvent(thumb(), "accessibilityAction", {
    nativeEvent: { actionName: "other" },
  })
  expect(change).toHaveBeenCalledTimes(2)
})

it("drags the closest thumb and commits on release", async () => {
  const change = jest.fn()
  const commit = jest.fn()
  await render(
    <Slider
      testId="slider"
      defaultValue={[20, 80]}
      label="Range"
      onValueChange={change}
      onValueCommit={commit}
    />
  )
  await layout()
  await grant(12 + 30)
  expect(change).toHaveBeenLastCalledWith([30, 80], undefined)
  await move(12 + 95)
  expect(change).toHaveBeenLastCalledWith([80, 80], undefined)
  expect(commit).not.toHaveBeenCalled()
  await release()
  expect(commit).toHaveBeenCalledWith([80, 80], undefined)
})

it("disables the pan gesture and exposes no actions when disabled", async () => {
  await render(
    <Slider testId="slider" defaultValue={[50]} label="Budget" disabled />
  )
  expect(pan().enabled).toBe(false)
  expect(thumb().props.accessibilityState).toEqual({ disabled: true })
  expect(thumb().props.accessibilityActions).toBeUndefined()
})

it("claims the drag from the first touch so a parent swipe cannot take it", async () => {
  await render(<Slider testId="slider" defaultValue={[50]} label="Volume" />)
  expect(pan().enabled).toBe(true)
  expect(pan().minDistance).toBe(0)
})

it("stays on the controlled value until it changes", async () => {
  const change = jest.fn()
  const { rerender } = await render(
    <Slider testId="slider" value={[30]} onValueChange={change} label="V" />
  )
  await fireEvent(thumb(), "accessibilityAction", {
    nativeEvent: { actionName: "increment" },
  })
  expect(change).toHaveBeenCalledWith([31], expect.anything())
  expect(thumb().props.accessibilityValue.now).toBe(30)
  await rerender(
    <Slider testId="slider" value={[31]} onValueChange={change} label="V" />
  )
  expect(thumb().props.accessibilityValue.now).toBe(31)
})

it("renders marks hidden from assistive technologies and speaks the mark label", async () => {
  await render(
    <Slider
      testId="slider"
      defaultValue={[37]}
      label="Temperature"
      marks={[
        { value: 0, label: "0°C" },
        { value: 37, label: "37°C" },
        { value: 100 },
      ]}
    />
  )
  expect(screen.getByText("0°C", { includeHiddenElements: true })).toBeTruthy()
  expect(screen.getByText("100", { includeHiddenElements: true })).toBeTruthy()
  expect(thumb().props.accessibilityValue.text).toBe("37°C")
})
