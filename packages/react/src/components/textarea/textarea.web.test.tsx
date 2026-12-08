import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Textarea } from "./textarea.web"

describe("Textarea", () => {
  it("associates the label and descriptions and forwards rows and state", () => {
    render(
      <Textarea
        label="Message"
        sample="Example"
        help="Help"
        status="error"
        required
        rows={3}
      />
    )
    const field = screen.getByRole("textbox", { name: "Message" })
    expect(field).toHaveAttribute("rows", "3")
    expect(field).toHaveAttribute("aria-invalid", "true")
    expect(field).toBeRequired()
    expect(field).toHaveAccessibleDescription("Example Help")
    expect(screen.getByText("Example")).toHaveClass("sample")
    expect(screen.getByText("Help")).toHaveClass("help", "help--error")
    expect(screen.queryByText(/\/150/)).toBeNull()
  })

  it("counts uncontrolled input and resets with the form", async () => {
    const change = vi.fn()
    render(
      <form>
        <Textarea
          label="Message"
          defaultValue="Hi"
          maxLength={150}
          onChange={change}
        />
        <button type="reset">Reset</button>
      </form>
    )
    const field = screen.getByRole("textbox", { name: "Message" })
    expect(screen.getByText("2/150")).toBeInTheDocument()
    fireEvent.change(field, { target: { value: "Hello\nworld" } })
    expect(screen.getByText("11/150")).toBeInTheDocument()
    expect(change).toHaveBeenCalledWith("Hello\nworld", expect.anything())
    fireEvent.click(screen.getByRole("button", { name: "Reset" }))
    await waitFor(() => expect(screen.getByText("2/150")).toBeInTheDocument())
    expect(field).toHaveValue("Hi")
  })

  it("reflects controlled values and a zero limit", () => {
    const { rerender } = render(
      <Textarea
        accessibilityLabel="Message"
        value="one"
        maxLength={5}
        readOnly
      />
    )
    expect(screen.getByText("3/5")).toBeInTheDocument()
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly")
    rerender(
      <Textarea accessibilityLabel="Message" value="" maxLength={0} disabled />
    )
    expect(screen.getByText("0/0")).toBeInTheDocument()
    expect(screen.getByRole("textbox")).toBeDisabled()
  })

  it("keeps the counter when a form reset is prevented", async () => {
    render(
      <form onReset={(event) => event.preventDefault()}>
        <Textarea label="Message" defaultValue="Hi" maxLength={150} />
        <button type="reset">Reset</button>
      </form>
    )
    const field = screen.getByRole("textbox", { name: "Message" })
    fireEvent.change(field, { target: { value: "Hello" } })
    fireEvent.click(screen.getByRole("button", { name: "Reset" }))
    await waitFor(() => expect(screen.getByText("5/150")).toBeInTheDocument())
    expect(field).toHaveValue("Hello")
  })
})
