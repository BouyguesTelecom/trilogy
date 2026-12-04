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
          onValueChange={(next, event) => {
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
      expect(input.parentElement).toHaveClass("input-container")
      expect(input.previousElementSibling).toBe(label)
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
    it("renders the input alone without a label", () => {
      render(<Input accessibilityLabel="Name" testId="input" />)
      expect(screen.getByTestId("input").parentElement).not.toHaveClass(
        "input-container"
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
