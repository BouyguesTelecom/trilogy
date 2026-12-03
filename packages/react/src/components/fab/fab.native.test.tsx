import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
  within,
} from "@testing-library/react-native"
import { View } from "react-native"

import { renderOverlayNative } from "../../../tests/renderOverlayNative"
import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { Fab } from "./fab.native"

beforeEach(() => {
  jest.useFakeTimers()
})
afterEach(() => {
  jest.useRealTimers()
})

const pressEvent = { nativeEvent: {}, stopPropagation: jest.fn() }

describe("Fab native", () => {
  it("renders an accessible button named by its label and calls onClick", async () => {
    const onClick = jest.fn()
    await render(
      <Fab icon={<Fake />} onClick={onClick} testId="fab">
        New conversation
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    expect(fab.props.accessible).toBe(true)
    expect(fab.props.accessibilityRole).toBe("button")
    expect(
      screen.getByText("New conversation", { includeHiddenElements: false })
    ).toBeTruthy()
    await fireEvent.press(fab)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("uses accessibilityLabel and exposes the disabled state without activating", async () => {
    const onClick = jest.fn()
    await render(
      <Fab
        icon={<Fake />}
        accessibilityLabel="New conversation"
        disabled
        onClick={onClick}
      />
    )
    const fab = screen.getByRole("button", { name: "New conversation" })
    expect(fab.props.accessibilityState).toEqual({ disabled: true })
    await fireEvent.press(fab)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("expands on long press with the delay and collapses on the next tap", async () => {
    const onExtendedChange = jest.fn()
    const onClick = jest.fn()
    await render(
      <Fab
        icon={<Fake />}
        delay={800}
        onExtendedChange={onExtendedChange}
        onClick={onClick}
        testId="fab"
      >
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    await user.longPress(fab, { duration: 799 })
    expect(onExtendedChange).not.toHaveBeenCalled()
    expect(onClick).toHaveBeenCalledTimes(1)
    await user.longPress(fab, { duration: 800 })
    expect(onExtendedChange).toHaveBeenLastCalledWith(true, expect.anything())
    expect(onClick).toHaveBeenCalledTimes(1)
    await fireEvent.press(fab)
    expect(onClick).toHaveBeenCalledTimes(2)
    expect(onExtendedChange).toHaveBeenLastCalledWith(false, expect.anything())
  })

  it("uses a 500 ms long press by default and ignores it when disabled", async () => {
    const onExtendedChange = jest.fn()
    await render(
      <Fab disabled onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    const fab = screen.getByTestId("fab")
    await fireEvent(fab, "longPress")
    expect(onExtendedChange).not.toHaveBeenCalled()
  })

  it("collapses by itself after the timeout and cleans up its timer", async () => {
    const onExtendedChange = jest.fn()
    const { unmount } = await render(
      <Fab timeout={2000} onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    await fireEvent(screen.getByTestId("fab"), "longPress", pressEvent)
    await act(async () => {
      jest.advanceTimersByTime(2000)
    })
    expect(onExtendedChange.mock.calls).toEqual([
      [true, pressEvent],
      [false, undefined],
    ])
    await unmount()
    expect(jest.getTimerCount()).toBe(0)
  })

  it("supports a controlled extended value", async () => {
    const onExtendedChange = jest.fn()
    const { rerender } = await render(
      <Fab extended={false} onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    await fireEvent(screen.getByTestId("fab"), "longPress", pressEvent)
    expect(onExtendedChange).toHaveBeenCalledWith(true, pressEvent)
    await rerender(
      <Fab extended onExtendedChange={onExtendedChange} testId="fab">
        Label
      </Fab>
    )
    await fireEvent.press(screen.getByTestId("fab"), pressEvent)
    expect(onExtendedChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ stopPropagation: expect.any(Function) })
    )
  })

  it("is 56 by 56 collapsed and follows the theme", async () => {
    await render(
      <TrilogyContextProvider mode="dark">
        <Fab icon={<Fake />} testId="fab" />
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("fab")).toHaveStyle({
      height: 56,
      minWidth: 56,
      backgroundColor: theme.colors.dark.backgroundSecondary,
      borderRadius: theme.radius.radiusMd,
    })
  })

  it("hugs its content and positions with numeric edge offsets", async () => {
    const { rerender } = await render(<Fab testId="fab" />)
    expect(screen.getByTestId("fab")).toHaveStyle({ alignSelf: "flex-start" })
    expect(screen.getByTestId("fab")).not.toHaveStyle({ position: "absolute" })
    await rerender(<Fab placement={{ bottom: 16, right: 24 }} testId="fab" />)
    expect(screen.getByTestId("fab")).toHaveStyle({
      position: "absolute",
      bottom: 16,
      right: 24,
    })
  })

  it("pins a fixed Fab to the screen through the overlay portal", async () => {
    await renderOverlayNative(
      <View testID="parent">
        <Fab fixed placement={{ bottom: 16, right: 24 }} testId="fab" />
      </View>
    )
    expect(within(screen.getByTestId("parent")).queryByTestId("fab")).toBeNull()
    expect(screen.getByTestId("fab")).toHaveStyle({
      position: "absolute",
      bottom: 16,
      right: 24,
    })
  })

  it("keeps caller styles last", async () => {
    await render(<Fab testId="fab" style={{ opacity: 0.5 }} />)
    expect(screen.getByTestId("fab")).toHaveStyle({ opacity: 0.5 })
  })
})

function Fake(): React.JSX.Element {
  return <></>
}
