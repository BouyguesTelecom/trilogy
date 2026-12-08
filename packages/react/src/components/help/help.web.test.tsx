import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { HelpStatus } from "./help.types"
import { Help } from "./help.web"

describe("Help web", () => {
  it("renders a paragraph with only the help class", () => {
    render(<Help testId="help">Use your work address.</Help>)
    const help = screen.getByTestId("help")
    expect(help.tagName).toBe("P")
    expect(help).toHaveClass("help")
    expect(help).not.toHaveClass("text")
    expect(help).toHaveTextContent("Use your work address.")
  })

  it.each(Object.values(HelpStatus))(
    "applies the %s status class",
    (status) => {
      render(
        <Help status={status} testId="help">
          Validation message
        </Help>
      )
      expect(screen.getByTestId("help")).toHaveClass(`help--${status}`)
    }
  )

  it("applies disabled, identifier, and custom style", () => {
    render(
      <Help
        disabled
        id="description"
        testId="help"
        className="extra"
        style={{ marginTop: 4 }}
      >
        Disabled message
      </Help>
    )
    const help = screen.getByTestId("help")
    expect(help).toHaveAttribute("id", "description")
    expect(help).toHaveClass("help--disabled", "extra")
    expect(help).toHaveStyle({ marginTop: "4px" })
  })
})
