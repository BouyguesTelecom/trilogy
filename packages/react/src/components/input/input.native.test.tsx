import { fireEvent, render, screen } from "@testing-library/react-native"

import { theme } from "../../constants/theme"
import { Input } from "./input.native"

describe("Input native", () => {
  it("exposes the label, password state and disabled state", async () => {
    await render(
      <Input
        accessibilityLabel="Password"
        accessibilityHint="Use eight characters"
        type="password"
        disabled
        testId="input"
      />
    )
    const input = screen.getByTestId("input")
    expect(input.props.accessibilityLabel).toBe("Password")
    expect(input.props.accessibilityHint).toBe("Use eight characters")
    expect(input.props.secureTextEntry).toBe(true)
    expect(input.props.accessibilityState.disabled).toBe(true)
    expect(input.props.editable).toBe(false)
  })
  it("shows the focus with an outline, so the border and the size do not change", async () => {
    await render(<Input accessibilityLabel="Name" testId="input" />)
    const flat = () =>
      Object.assign(
        {},
        ...[screen.getByTestId("input").props.style].flat(Infinity)
      )
    const before = flat()
    expect(before.outlineWidth).toBeUndefined()
    await fireEvent(screen.getByTestId("input"), "focus", { nativeEvent: {} })
    const after = flat()
    expect(after.outlineWidth).toBe(theme.borderWidths.borderWidthMd)
    expect(after.borderWidth).toBe(before.borderWidth)
    expect(after.minHeight).toBe(before.minHeight)
  })
  it("forwards the original change event with the next value", async () => {
    const onValueChange = jest.fn()
    await render(
      <Input
        accessibilityLabel="Name"
        onValueChange={onValueChange}
        testId="input"
      />
    )
    const event = { nativeEvent: { text: "Ada", eventCount: 1, target: 1 } }
    await fireEvent(screen.getByTestId("input"), "change", event)
    expect(onValueChange).toHaveBeenCalledWith("Ada", event)
  })
  it("preserves controlled values and read-only state", async () => {
    await render(
      <Input
        accessibilityLabel="Name"
        value="Ada"
        readOnly
        status="error"
        maxLength={8}
        testId="input"
      />
    )
    const input = screen.getByTestId("input")
    expect(input.props.value).toBe("Ada")
    expect(input.props.editable).toBe(false)
    expect(input.props["aria-invalid"]).toBe(true)
    expect(input.props.maxLength).toBe(8)
  })
  it("keeps a disabled input non-editable when readOnly is explicitly false", async () => {
    await render(
      <Input
        accessibilityLabel="Name"
        disabled
        readOnly={false}
        testId="input"
      />
    )
    const input = screen.getByTestId("input")
    expect(input.props.editable).toBe(false)
    expect(input.props.readOnly).toBe(true)
    expect(input.props.accessibilityState.disabled).toBe(true)
  })
  describe("label", () => {
    it("shows the label above the input and names the input with it", async () => {
      await render(<Input label="Email" testId="input" />)
      expect(screen.getByText("Email")).toBeTruthy()
      expect(screen.getByTestId("input").props.accessibilityLabel).toBe("Email")
    })
    it("lets accessibilityLabel replace the name taken from the label", async () => {
      await render(
        <Input label="Email" accessibilityLabel="Work email" testId="input" />
      )
      expect(screen.getByTestId("input").props.accessibilityLabel).toBe(
        "Work email"
      )
    })
  })
  describe("events", () => {
    it("reports the key and the original event on key press and key up", async () => {
      const onKeyPress = jest.fn()
      const onKeyUp = jest.fn()
      await render(
        <Input
          accessibilityLabel="Name"
          onKeyPress={onKeyPress}
          onKeyUp={onKeyUp}
          testId="input"
        />
      )
      const pressed = { nativeEvent: { key: "a" } }
      const released = { nativeEvent: { key: "Enter" } }
      await fireEvent(screen.getByTestId("input"), "keyPress", pressed)
      await fireEvent(screen.getByTestId("input"), "keyUp", released)
      expect(onKeyPress).toHaveBeenCalledWith("a", pressed)
      expect(onKeyUp).toHaveBeenCalledWith("Enter", released)
    })
    it("reports the original pointer event on mouse enter and leave", async () => {
      const onMouseEnter = jest.fn()
      const onMouseLeave = jest.fn()
      await render(
        <Input
          accessibilityLabel="Name"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          testId="input"
        />
      )
      const event = { nativeEvent: { pointerType: "mouse" } }
      await fireEvent(screen.getByTestId("input"), "pointerEnter", event)
      await fireEvent(screen.getByTestId("input"), "pointerLeave", event)
      expect(onMouseEnter).toHaveBeenCalledWith(event)
      expect(onMouseLeave).toHaveBeenCalledWith(event)
    })
  })
})
