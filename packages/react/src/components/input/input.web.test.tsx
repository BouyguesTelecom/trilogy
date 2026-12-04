import { createRef, useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Input } from "./input.web"

describe("Input web", () => {
  it("associates a visible label and forwards the ref and description", () => {
    const ref = createRef<HTMLInputElement>()
    render(
      <>
        <label htmlFor="email">Email</label>
        <Input ref={ref} id="email" type="email" describedBy="help" required />
        <p id="help">Use your address</p>
      </>
    )
    const input = screen.getByRole("textbox", { name: "Email" })
    expect(ref.current).toBe(input)
    expect(input).toHaveAccessibleDescription("Use your address")
    expect(input).toBeRequired()
  })
  it("reports the original event and permits controlled editing", async () => {
    const callback = vi.fn()
    const Example = () => {
      const [value, setValue] = useState("")
      return (
        <Input
          accessibilityLabel="Name"
          value={value}
          onChange={(next, event) => {
            callback(next, event)
            setValue(next)
          }}
        />
      )
    }
    render(<Example />)
    await userEvent.setup().type(screen.getByRole("textbox"), "ab")
    expect(screen.getByRole("textbox")).toHaveValue("ab")
    expect(callback).toHaveBeenLastCalledWith(
      "ab",
      expect.objectContaining({ type: "change" })
    )
  })
  it("preserves uncontrolled, read-only and validation states", () => {
    render(
      <Input
        accessibilityLabel="Name"
        defaultValue="Ada"
        readOnly
        status="error"
        maxLength={8}
      />
    )
    const input = screen.getByRole("textbox")
    expect(input).toHaveValue("Ada")
    expect(input).toHaveAttribute("readonly")
    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(input).toHaveAttribute("maxlength", "8")
  })
  it("forwards focus and blur events", () => {
    const onFocus = vi.fn(),
      onBlur = vi.fn()
    render(
      <Input accessibilityLabel="Name" onFocus={onFocus} onBlur={onBlur} />
    )
    fireEvent.focus(screen.getByRole("textbox"))
    fireEvent.blur(screen.getByRole("textbox"))
    expect(onFocus).toHaveBeenCalledOnce()
    expect(onBlur).toHaveBeenCalledOnce()
  })
  it("exposes disabled and password semantics", () => {
    render(<Input type="password" accessibilityLabel="Password" disabled />)
    expect(screen.getByLabelText("Password")).toBeDisabled()
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password"
    )
  })
  describe("label", () => {
    it("names the input through a linked Label above it", () => {
      render(<Input label="Email" id="email" />)
      const input = screen.getByRole("textbox", { name: "Email" })
      const label = screen.getByText("Email")
      expect(label.tagName).toBe("LABEL")
      expect(label).toHaveAttribute("for", "email")
      expect(input).toHaveAttribute("id", "email")
      expect(label).toHaveClass("input-label")
      expect(input.closest(".input-control")?.previousElementSibling).toBe(
        label
      )
    })
    it("generates an id and gives one per input", () => {
      render(
        <>
          <Input label="First" />
          <Input label="Second" />
        </>
      )
      const [first, second] = screen.getAllByRole("textbox")
      expect(first.id).not.toBe("")
      expect(first.id).not.toBe(second.id)
    })
    it("focuses the input when the label is clicked", async () => {
      render(<Input label="Email" />)
      await userEvent.setup().click(screen.getByText("Email"))
      expect(screen.getByRole("textbox")).toHaveFocus()
    })
    it("renders the input without a label", () => {
      render(<Input accessibilityLabel="Name" testId="input" />)
      expect(screen.getByTestId("input").closest(".input-control")).toBeTruthy()
    })
  })
  describe("sample and help", () => {
    it("shows both texts and associates them with the input", () => {
      render(
        <Input
          label="Email"
          sample="name@example.com"
          help="Use your work address."
          status="error"
          testId="email"
        />
      )
      const input = screen.getByRole("textbox", { name: "Email" })
      const sample = screen.getByText("name@example.com")
      const help = screen.getByText("Use your work address.")
      expect(sample).toHaveClass("input-sample")
      expect(help).toHaveClass("input-help", "input-help--error")
      expect(input).toHaveAccessibleDescription(
        "name@example.com Use your work address."
      )
    })

    it("renders custom help nodes as supplied", () => {
      render(
        <Input
          accessibilityLabel="Email"
          help={<strong data-testid="custom-help">Custom help</strong>}
        />
      )
      expect(screen.getByTestId("custom-help").tagName).toBe("STRONG")
    })

    it("shows sample without requiring a label on Web", () => {
      render(
        <Input
          accessibilityLabel="Email"
          sample="name@example.com"
          testId="email"
        />
      )
      expect(screen.getByText("name@example.com")).toHaveClass("input-sample")
      expect(screen.getByTestId("email")).toHaveAccessibleDescription(
        "name@example.com"
      )
    })
  })
  describe("add-ons and numeric step", () => {
    it("places add-ons around the input without changing its accessible name", () => {
      render(
        <Input
          accessibilityLabel="Amount"
          addOnStart="€"
          addOnEnd="EUR"
          testId="amount"
        />
      )
      const input = screen.getByRole("textbox", { name: "Amount" })
      const control = input.closest(".input-control")!
      expect(
        Array.from(control.children).map((child) => child.textContent)
      ).toEqual(["€", "", "EUR"])
      expect(input).toHaveAttribute("data-testid", "amount")
    })

    it("forwards step to the native number input", () => {
      render(<Input accessibilityLabel="Amount" type="number" step={0.5} />)
      expect(screen.getByRole("spinbutton")).toHaveAttribute("step", "0.5")
    })
  })
  describe("security gauge", () => {
    it("evaluates securityRules against the current uncontrolled value", async () => {
      render(
        <Input
          accessibilityLabel="Password"
          type="password"
          testId="password"
          securityGauge
          securityRules={[
            { label: "At least 4 characters", patternValidator: /^.{4,}$/ },
            { label: "A number", patternValidator: /\d/ },
          ]}
        />
      )
      await userEvent.setup().type(screen.getByTestId("password"), "Abcd1")
      expect(
        screen.getByText("At least 4 characters").closest(".input-rule")
      ).toHaveClass("input-rule--valid")
      expect(screen.getByText("A number").closest(".input-rule")).toHaveClass(
        "input-rule--valid"
      )
      expect(screen.getByRole("progressbar")).toHaveAttribute(
        "aria-valuenow",
        "2"
      )
    })
  })
  describe("events", () => {
    it("reports the key and the original event on key up and key press", () => {
      const onKeyUp = vi.fn()
      const onKeyPress = vi.fn()
      render(
        <Input
          accessibilityLabel="Name"
          onKeyUp={onKeyUp}
          onKeyPress={onKeyPress}
        />
      )
      const input = screen.getByRole("textbox")
      fireEvent.keyPress(input, { key: "a", charCode: 97 })
      fireEvent.keyUp(input, { key: "Enter" })
      expect(onKeyPress).toHaveBeenCalledWith(
        "a",
        expect.objectContaining({ type: "keypress" })
      )
      expect(onKeyUp).toHaveBeenCalledWith(
        "Enter",
        expect.objectContaining({ type: "keyup" })
      )
    })
    it("lets the consumer stop the propagation of a key event", () => {
      const parent = vi.fn()
      render(
        <div onKeyUp={parent}>
          <Input
            accessibilityLabel="Name"
            onKeyUp={(_key, event) => event.stopPropagation()}
          />
        </div>
      )
      fireEvent.keyUp(screen.getByRole("textbox"), { key: "a" })
      expect(parent).not.toHaveBeenCalled()
    })
    it("reports the original event on mouse enter and leave", () => {
      const onMouseEnter = vi.fn()
      const onMouseLeave = vi.fn()
      render(
        <Input
          accessibilityLabel="Name"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />
      )
      fireEvent.mouseEnter(screen.getByRole("textbox"))
      fireEvent.mouseLeave(screen.getByRole("textbox"))
      expect(onMouseEnter).toHaveBeenCalledOnce()
      expect(onMouseEnter.mock.calls[0][0]).toBeDefined()
      expect(onMouseLeave).toHaveBeenCalledOnce()
    })
  })
})
