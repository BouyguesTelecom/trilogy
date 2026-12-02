import { act, render, screen } from "@testing-library/react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Countdown } from "./countdown.native"
import { CountdownFormat, CountdownSize } from "./countdown.types"

const start = new Date("2030-01-01T00:00:00Z")
beforeEach(() => {
  jest.useFakeTimers()
  jest.setSystemTime(start)
})
afterEach(() => {
  jest.useRealTimers()
})

it("keeps the background style stable across ticks and updates it with the theme", async () => {
  const deadline = new Date(start.getTime() + 10_000)
  const { rerender } = await render(
    <TrilogyContextProvider mode="light">
      <Countdown deadline={deadline} background="success" testId="timer" />
    </TrilogyContextProvider>
  )
  const initialStyle = screen.getByTestId("timer").props.style[2]
  await act(async () => {
    jest.advanceTimersByTime(1000)
  })
  expect(screen.getByTestId("timer").props.style[2]).toBe(initialStyle)
  await rerender(
    <TrilogyContextProvider mode="dark">
      <Countdown deadline={deadline} background="success" testId="timer" />
    </TrilogyContextProvider>
  )
  expect(screen.getByTestId("timer")).toHaveStyle({
    backgroundColor: theme.colors.dark.backgroundSuccess,
  })
  expect(screen.getByTestId("timer").props.style[2]).not.toBe(initialStyle)
})

it("exposes an accessible timer with a label and the remaining time as value", async () => {
  const deadline = new Date(start.getTime() + 90_000)
  const { rerender } = await render(
    <Countdown
      deadline={deadline}
      format={CountdownFormat.MIN_SEC}
      testId="timer"
    />
  )
  const timer = screen.getByTestId("timer")
  expect(timer.props.accessible).toBe(true)
  expect(timer.props.accessibilityRole).toBe("timer")
  expect(timer.props.accessibilityLabel).toBe("Countdown")
  expect(timer.props.accessibilityValue).toEqual({ text: "01M 30S" })
  await rerender(
    <Countdown
      deadline={deadline}
      format={CountdownFormat.MIN_SEC}
      label="Offer ends in"
      testId="timer"
    />
  )
  expect(screen.getByTestId("timer").props.accessibilityLabel).toBe(
    "Offer ends in"
  )
})

it("updates the remaining seconds and stops at zero", async () => {
  const { unmount } = await render(
    <Countdown
      deadline={new Date(start.getTime() + 2000)}
      format={CountdownFormat.SEC}
      testId="timer"
    />
  )
  expect(screen.getByText("02S")).toBeTruthy()
  await act(async () => {
    jest.advanceTimersByTime(1000)
  })
  expect(screen.getByText("01S")).toBeTruthy()
  await act(async () => {
    jest.advanceTimersByTime(2000)
  })
  expect(screen.getByText("00S")).toBeTruthy()
  await unmount()
  expect(jest.getTimerCount()).toBe(0)
})

it("renders the selected units and the active theme's background", async () => {
  await render(
    <TrilogyContextProvider mode="dark">
      <Countdown
        testId="timer"
        deadline={new Date(start.getTime() + 90000000)}
        format={CountdownFormat.DAY_HOUR}
        background="success"
        size={CountdownSize.small}
      />
    </TrilogyContextProvider>
  )
  expect(screen.getByTestId("timer")).toHaveStyle({
    backgroundColor: theme.colors.dark.backgroundSuccess,
    borderRadius: theme.radius.radiusSm,
  })
  expect(screen.getByText("01J:01H")).toBeTruthy()
})

it("keeps caller styles last and shows zero for an expired deadline", async () => {
  await render(
    <Countdown
      id="clock"
      testId="timer"
      deadline={new Date(start.getTime() - 1)}
      format={CountdownFormat.SEC}
      style={{ backgroundColor: "red" }}
    />
  )
  expect(screen.getByTestId("timer").props.nativeID).toBe("clock")
  expect(screen.getByTestId("timer")).toHaveStyle({ backgroundColor: "red" })
  expect(screen.getByText("00S")).toBeTruthy()
})
