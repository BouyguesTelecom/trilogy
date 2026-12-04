import { useState } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Input } from "./input.web"
import { getFormattedCaret } from "./inputFormat"

const phone = (text: string) =>
  text
    .replace(/\D/g, "")
    .replace(/(.{2})/g, "$1 ")
    .trim()

describe("Input web, submit and keyboard", () => {
  it("submits the text with the original event on Enter only", () => {
    const onSubmit = vi.fn()
    render(
      <Input
        accessibilityLabel="Search"
        defaultValue="trilogy"
        onSubmit={onSubmit}
      />
    )
    const input = screen.getByRole("textbox")
    fireEvent.keyDown(input, { key: "a" })
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(
      "trilogy",
      expect.objectContaining({ type: "keydown", key: "Enter" })
    )
  })

  it("does not submit while an IME composition is running", () => {
    const onSubmit = vi.fn()
    render(<Input accessibilityLabel="Search" onSubmit={onSubmit} />)
    fireEvent.keyDown(screen.getByRole("textbox"), {
      key: "Enter",
      isComposing: true,
    })
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("lets the consumer stop the propagation of the submit event", () => {
    const parent = vi.fn()
    render(
      <div onKeyDown={parent}>
        <Input
          accessibilityLabel="Search"
          onSubmit={(_value, event) => event.stopPropagation()}
        />
      </div>
    )
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" })
    expect(parent).not.toHaveBeenCalled()
  })

  it("passes the action key hint", () => {
    render(<Input accessibilityLabel="Search" enterKeyHint="search" />)
    expect(screen.getByRole("textbox")).toHaveAttribute(
      "enterkeyhint",
      "search"
    )
  })

  it("focuses the input when it is shown, with autoFocus", () => {
    render(<Input accessibilityLabel="Name" autoFocus />)
    expect(screen.getByRole("textbox")).toHaveFocus()
  })

  it("is not focused by default", () => {
    render(<Input accessibilityLabel="Name" />)
    expect(screen.getByRole("textbox")).not.toHaveFocus()
  })
})

describe("Input web, capitalization, bounds and types", () => {
  it.each([
    ["email", "none"],
    ["password", "none"],
  ])("does not capitalize a %s input by default", (type, expected) => {
    render(
      <Input accessibilityLabel="Field" type={type as "email"} testId="input" />
    )
    expect(screen.getByTestId("input")).toHaveAttribute(
      "autocapitalize",
      expected
    )
  })

  it("leaves the platform default for a text input", () => {
    render(<Input accessibilityLabel="Field" testId="input" />)
    expect(screen.getByTestId("input")).not.toHaveAttribute("autocapitalize")
  })

  it.each(["none", "sentences", "words", "characters"] as const)(
    "applies autoCapitalize %s, even on an email input",
    (value) => {
      render(
        <Input
          accessibilityLabel="Field"
          type="email"
          autoCapitalize={value}
          testId="input"
        />
      )
      expect(screen.getByTestId("input")).toHaveAttribute(
        "autocapitalize",
        value
      )
    }
  )

  it("passes min and max to the input", () => {
    render(
      <Input
        accessibilityLabel="Age"
        type="number"
        min={18}
        max={99}
        testId="input"
      />
    )
    expect(screen.getByTestId("input")).toHaveAttribute("min", "18")
    expect(screen.getByTestId("input")).toHaveAttribute("max", "99")
  })

  it("accepts date bounds as text", () => {
    render(
      <Input
        accessibilityLabel="Day"
        type="date"
        min="2026-01-01"
        max="2026-12-31"
        testId="input"
      />
    )
    expect(screen.getByTestId("input")).toHaveAttribute("min", "2026-01-01")
  })

  it.each(["tel", "url", "date", "datetime-local"] as const)(
    "renders a %s input",
    (type) => {
      render(<Input accessibilityLabel="Field" type={type} testId="input" />)
      expect(screen.getByTestId("input")).toHaveAttribute("type", type)
    }
  )
})

describe("Input web, required label", () => {
  it("ends the label with an accent asterisk, hidden from assistive technologies", () => {
    render(<Input label="Email" required />)
    const label = screen.getByText("Email", { selector: "label" })
    const star = label.querySelector(".input-required")
    expect(star).toHaveTextContent("*")
    expect(star).toHaveAttribute("aria-hidden", "true")
    expect(label.lastElementChild).toBe(star)
  })

  it("keeps the input named by the label text alone, and required", () => {
    render(<Input label="Email" required />)
    expect(screen.getByRole("textbox", { name: "Email" })).toBeRequired()
  })

  it("has no asterisk when the input is not required", () => {
    render(<Input label="Email" />)
    expect(document.querySelector(".input-required")).toBeNull()
  })

  it("has no asterisk without a label", () => {
    render(<Input accessibilityLabel="Email" required />)
    expect(document.querySelector(".input-required")).toBeNull()
  })
})

describe("Input web, formatPattern", () => {
  it("formats the default value that is shown", () => {
    render(
      <Input
        accessibilityLabel="Phone"
        defaultValue="0612345678"
        formatPattern={phone}
      />
    )
    expect(screen.getByRole("textbox")).toHaveValue("06 12 34 56 78")
  })

  it("formats the controlled value that is shown", () => {
    render(
      <Input
        accessibilityLabel="Phone"
        value="0612"
        onValueChange={() => {}}
        formatPattern={phone}
      />
    )
    expect(screen.getByRole("textbox")).toHaveValue("06 12")
  })

  it("formats while typing and reports the formatted text with the event", async () => {
    const onValueChange = vi.fn()
    render(
      <Input
        accessibilityLabel="Phone"
        formatPattern={phone}
        onValueChange={onValueChange}
      />
    )
    await userEvent.setup().type(screen.getByRole("textbox"), "06123")
    expect(screen.getByRole("textbox")).toHaveValue("06 12 3")
    expect(onValueChange).toHaveBeenLastCalledWith(
      "06 12 3",
      expect.objectContaining({ type: "change" })
    )
  })

  it("works as a controlled input", async () => {
    const Example = () => {
      const [value, setValue] = useState("")
      return (
        <Input
          accessibilityLabel="Phone"
          value={value}
          onValueChange={setValue}
          formatPattern={phone}
        />
      )
    }
    render(<Example />)
    await userEvent.setup().type(screen.getByRole("textbox"), "0612")
    expect(screen.getByRole("textbox")).toHaveValue("06 12")
  })

  it("keeps the caret after the same digits when a digit is typed in the middle", async () => {
    render(
      <Input
        accessibilityLabel="Phone"
        defaultValue="06 12"
        formatPattern={phone}
      />
    )
    const input = screen.getByRole<HTMLInputElement>("textbox")
    await userEvent
      .setup()
      .type(input, "3", { initialSelectionStart: 2, initialSelectionEnd: 2 })
    expect(input).toHaveValue("06 31 2")
    expect(input.selectionStart).toBe(4)
    expect(input.selectionEnd).toBe(4)
  })
})

describe("getFormattedCaret", () => {
  it.each([
    ["0612", 4, "06 12", 5],
    ["06123", 3, "06 12 3", 4],
    ["061", 0, "06 1", 0],
    ["06 1", 4, "06 1", 4],
    ["abc", 99, "ab c", 4],
  ])(
    "moves the caret of %s at %i in %s to %i",
    (raw, caret, formatted, expected) => {
      expect(getFormattedCaret(raw, caret, formatted)).toBe(expected)
    }
  )
})
