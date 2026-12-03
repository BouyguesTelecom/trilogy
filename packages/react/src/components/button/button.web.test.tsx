import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ButtonMarkup, ButtonVariant } from "./button.types"
import { Button } from "./button.web"

describe("Button web", () => {
  it("renders a primary button and calls onClick", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Valider</Button>)
    const button = screen.getByRole("button", { name: "Valider" })
    expect(button).toHaveClass("button", "button--primary")
    expect(button).toHaveAttribute("type", "button")
    await userEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("does not invoke onClick when disabled", async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Valider
      </Button>
    )
    const button = screen.getByRole("button", { name: "Valider" })
    expect(button).toBeDisabled()
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it.each(Object.values(ButtonVariant))("applies the %s variant", (variant) => {
    render(<Button variant={variant}>Valider</Button>)
    expect(screen.getByRole("button")).toHaveClass(`button--${variant}`)
  })

  it("accepts enum values as JSX string literals", () => {
    render(<Button variant="secondary">Secondaire</Button>)
    expect(screen.getByRole("button", { name: "Secondaire" })).toHaveClass(
      "button--secondary"
    )
  })

  it("renders a link and keeps a disabled link inaccessible to keyboard", () => {
    const { rerender } = render(<Button href="/suite">Suite</Button>)
    expect(screen.getByRole("link", { name: "Suite" })).toHaveAttribute(
      "href",
      "/suite"
    )
    rerender(
      <Button href="/suite" disabled>
        Suite
      </Button>
    )
    expect(screen.getByRole("link")).toHaveAttribute("aria-disabled", "true")
    expect(screen.getByRole("link")).toHaveAttribute("tabindex", "-1")
  })

  it("renders input markup with its value", () => {
    render(
      <Button markup={ButtonMarkup.input} testId="submit">
        Envoyer
      </Button>
    )
    expect(screen.getByTestId("submit")).toHaveValue("Envoyer")
    expect(screen.getByTestId("submit")).toHaveAttribute("type", "submit")
  })

  it("forwards a custom inline style", () => {
    render(<Button style={{ color: "red" }}>Styled</Button>)
    expect(screen.getByRole("button", { name: "Styled" })).toHaveStyle({
      color: "rgb(255, 0, 0)",
    })
  })

  it("adds the fullwidth class from fullWidth", () => {
    render(
      <>
        <Button fullWidth>New</Button>
        <Button>None</Button>
      </>
    )
    expect(screen.getByRole("button", { name: "New" })).toHaveClass("fullwidth")
    expect(screen.getByRole("button", { name: "None" })).not.toHaveClass(
      "fullwidth"
    )
    expect(screen.getByRole("button", { name: "New" })).not.toHaveAttribute(
      "fullWidth"
    )
  })

  it("passes the click event and lets the consumer stop its propagation", async () => {
    const parent = vi.fn()
    const onClick = vi.fn((event: { stopPropagation: () => void }) =>
      event.stopPropagation()
    )
    const { rerender } = render(
      <div onClick={parent}>
        <Button>Valider</Button>
      </div>
    )
    await userEvent.click(screen.getByRole("button"))
    expect(parent).toHaveBeenCalledTimes(1)
    rerender(
      <div onClick={parent}>
        <Button onClick={onClick}>Valider</Button>
      </div>
    )
    await userEvent.click(screen.getByRole("button"))
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ type: "click" })
    )
    expect(parent).toHaveBeenCalledTimes(1)
  })
})
