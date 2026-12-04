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
    const onChange = jest.fn()
    await render(
      <Input accessibilityLabel="Name" onChange={onChange} testId="input" />
    )
    const event = { nativeEvent: { text: "Ada", eventCount: 1, target: 1 } }
    await fireEvent(screen.getByTestId("input"), "change", event)
    expect(onChange).toHaveBeenCalledWith("Ada", event)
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
  describe("sample and help", () => {
    it("shows sample and help and uses them as the default accessibility hint", async () => {
      await render(
        <Input
          label="Email"
          sample="name@example.com"
          help="Use your work address."
          status="error"
          testId="email"
        />
      )
      expect(screen.getByText("name@example.com")).toBeTruthy()
      expect(screen.getByText("Use your work address.")).toHaveStyle({
        color: theme.colors.light.colorError,
      })
      expect(screen.getByTestId("email").props.accessibilityHint).toBe(
        "name@example.com Use your work address."
      )
    })

    it("prefers an explicit accessibility hint", async () => {
      await render(
        <Input
          accessibilityLabel="Email"
          accessibilityHint="Enter a valid address."
          help="Example: name@example.com"
          testId="email"
        />
      )
      expect(screen.getByTestId("email").props.accessibilityHint).toBe(
        "Enter a valid address."
      )
    })

    it("shows sample only with a label, matching the previous Native behavior", async () => {
      await render(
        <>
          <Input label="Email" sample="name@example.com" testId="with-label" />
          <Input
            accessibilityLabel="Other email"
            sample="Hidden sample"
            testId="without-label"
          />
        </>
      )
      expect(screen.getByText("name@example.com")).toBeTruthy()
      expect(screen.queryByText("Hidden sample")).toBeNull()
      expect(
        screen.getByTestId("without-label").props.accessibilityHint
      ).toBeUndefined()
    })
  })
  describe("add-ons and security gauge", () => {
    it("renders textual add-ons around the input", async () => {
      await render(
        <Input
          accessibilityLabel="Amount"
          addOnStart="€"
          addOnEnd="EUR"
          testId="amount"
        />
      )
      expect(screen.getByText("€")).toBeTruthy()
      expect(screen.getByText("EUR")).toBeTruthy()
      expect(screen.getByTestId("amount").props.accessibilityLabel).toBe(
        "Amount"
      )
    })

    it("updates security rules from the input value", async () => {
      await render(
        <Input
          accessibilityLabel="Password"
          type="password"
          securityGauge
          securityRules={[
            { label: "At least 4 characters", patternValidator: /^.{4,}$/ },
            { label: "A number", patternValidator: /\d/ },
          ]}
          testId="password"
        />
      )
      const input = screen.getByTestId("password")
      const event = {
        nativeEvent: { text: "Abcd1", eventCount: 1, target: 1 },
      }
      await fireEvent(input, "change", event)
      expect(
        screen
          .getAllByRole("listitem")
          .map((rule) => rule.props.accessibilityValue)
      ).toEqual([{ text: "Met" }, { text: "Met" }])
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
