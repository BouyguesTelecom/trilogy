import { fireEvent, render, screen } from "@testing-library/react-native"
import { processColor } from "react-native"

import { theme } from "../../constants/theme"
import { Input } from "./input.native"

const phone = (text: string) =>
  text
    .replace(/\D/g, "")
    .replace(/(.{2})/g, "$1 ")
    .trim()
const field = () => screen.getByTestId("input")

describe("Input native, submit and keyboard", () => {
  it("submits the text with the original event", async () => {
    const onSubmit = jest.fn()
    await render(
      <Input accessibilityLabel="Search" onSubmit={onSubmit} testId="input" />
    )
    const event = { nativeEvent: { text: "trilogy" } }
    await fireEvent(field(), "submitEditing", event)
    expect(onSubmit).toHaveBeenCalledWith("trilogy", event)
  })

  it("passes the action key hint and autoFocus", async () => {
    await render(
      <Input
        accessibilityLabel="Search"
        enterKeyHint="search"
        autoFocus
        testId="input"
      />
    )
    expect(field().props.enterKeyHint).toBe("search")
    expect(field().props.autoFocus).toBe(true)
  })

  it("is not focused automatically by default", async () => {
    await render(<Input accessibilityLabel="Search" testId="input" />)
    expect(field().props.autoFocus).toBeFalsy()
  })
})

describe("Input native, capitalization and types", () => {
  it.each(["email", "password"] as const)(
    "does not capitalize a %s input by default",
    async (type) => {
      await render(
        <Input accessibilityLabel="Field" type={type} testId="input" />
      )
      expect(field().props.autoCapitalize).toBe("none")
    }
  )

  it("leaves the platform default for a text input", async () => {
    await render(<Input accessibilityLabel="Field" testId="input" />)
    expect(field().props.autoCapitalize).toBeUndefined()
  })

  it.each(["none", "sentences", "words", "characters"] as const)(
    "applies autoCapitalize %s",
    async (value) => {
      await render(
        <Input
          accessibilityLabel="Field"
          type="email"
          autoCapitalize={value}
          testId="input"
        />
      )
      expect(field().props.autoCapitalize).toBe(value)
    }
  )

  it.each([
    ["text", "default"],
    ["email", "email-address"],
    ["number", "numeric"],
    ["tel", "phone-pad"],
    ["url", "url"],
    ["date", "default"],
    ["datetime-local", "default"],
  ] as const)("picks the %s keyboard: %s", async (type, keyboard) => {
    await render(
      <Input accessibilityLabel="Field" type={type} testId="input" />
    )
    expect(field().props.keyboardType).toBe(keyboard)
  })
})

describe("Input native, required label", () => {
  it("ends the label with an accent asterisk", async () => {
    await render(<Input label="Email" required />)
    const star = screen.getByText("*", { exact: false, hidden: true } as never)
    expect(star).toBeTruthy()
    expect(
      processColor(
        Object.assign({}, ...[star.props.style].flat(Infinity)).color
      )
    ).toBe(processColor(theme.colors.light.colorAccent))
  })

  it("names the input with the label text alone", async () => {
    await render(<Input label="Email" required testId="input" />)
    expect(field().props.accessibilityLabel).toBe("Email")
    expect(field().props["aria-required"]).toBe(true)
  })

  it("has no asterisk when the input is not required", async () => {
    await render(<Input label="Email" />)
    expect(screen.queryByText(" *")).toBeNull()
  })

  it("has no asterisk without a label", async () => {
    await render(<Input accessibilityLabel="Email" required />)
    expect(screen.queryByText(" *")).toBeNull()
  })
})

describe("Input native, formatPattern", () => {
  it("formats the default value that is shown", async () => {
    await render(
      <Input
        accessibilityLabel="Phone"
        defaultValue="0612345678"
        formatPattern={phone}
        testId="input"
      />
    )
    expect(field().props.value).toBe("06 12 34 56 78")
  })

  it("formats the controlled value that is shown", async () => {
    await render(
      <Input
        accessibilityLabel="Phone"
        value="0612"
        formatPattern={phone}
        testId="input"
      />
    )
    expect(field().props.value).toBe("06 12")
  })

  it("formats while typing and reports the formatted text with the event", async () => {
    const onValueChange = jest.fn()
    await render(
      <Input
        accessibilityLabel="Phone"
        formatPattern={phone}
        onValueChange={onValueChange}
        testId="input"
      />
    )
    const event = { nativeEvent: { text: "06123", eventCount: 1, target: 1 } }
    await fireEvent(field(), "change", event)
    expect(field().props.value).toBe("06 12 3")
    expect(onValueChange).toHaveBeenCalledWith("06 12 3", event)
  })

  it("leaves a controlled value to its owner", async () => {
    const result = await render(
      <Input
        accessibilityLabel="Phone"
        value="06"
        formatPattern={phone}
        testId="input"
      />
    )
    await fireEvent(field(), "change", { nativeEvent: { text: "0612" } })
    expect(field().props.value).toBe("06")
    await result.rerender(
      <Input
        accessibilityLabel="Phone"
        value="0612"
        formatPattern={phone}
        testId="input"
      />
    )
    expect(field().props.value).toBe("06 12")
  })

  it("keeps the native defaultValue without a formatter", async () => {
    await render(
      <Input accessibilityLabel="Name" defaultValue="Ada" testId="input" />
    )
    expect(field().props.defaultValue).toBe("Ada")
  })
})
