import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AlertMarkup, AlertStatus } from "./alert.types"
import { Alert } from "./alert.web"
import { AlertContent } from "./content/alertContent.web"
import { AlertDescription } from "./description/alertDescription.web"
import { AlertTitle } from "./title/alertTitle.web"

describe("Alert web", () => {
  it.each(Object.values(AlertStatus))("applies status %s", (status) => {
    render(
      <Alert status={status} testId="alert">
        Message
      </Alert>
    )
    expect(screen.getByTestId("alert")).toHaveClass("alert", `alert--${status}`)
  })

  it("accepts enum values as JSX string literals", () => {
    render(
      <Alert status="success" markup="h2" testId="literal-alert">
        Message
      </Alert>
    )
    expect(screen.getByTestId("literal-alert")).toHaveClass("alert--success")
    expect(screen.getByTestId("literal-alert").tagName).toBe("H2")
  })

  it("composes content and preserves id, class and ref", () => {
    const ref = createRef<HTMLElement>()
    render(
      <Alert testId="alert" id="alert-id" className="extra" ref={ref}>
        <AlertContent>
          <AlertTitle>Titre</AlertTitle>
          <AlertDescription>Description</AlertDescription>
        </AlertContent>
      </Alert>
    )
    const alert = screen.getByTestId("alert")
    expect(alert).toHaveAttribute("id", "alert-id")
    expect(alert).toHaveClass("alert", "extra")
    expect(alert).not.toHaveClass("alert--information")
    expect(alert).toHaveTextContent("TitreDescription")
    expect(ref.current).toBe(alert)
  })

  it("handles valid and invalid markup", () => {
    const { rerender } = render(
      <Alert markup={AlertMarkup.h2} testId="alert">
        Message
      </Alert>
    )
    expect(screen.getByTestId("alert").tagName).toBe("H2")
    rerender(
      <Alert markup={"invalid" as AlertMarkup} testId="alert">
        Message
      </Alert>
    )
    expect(screen.getByTestId("alert").tagName).toBe("DIV")
  })

  it("exposes the alert role, except on a heading which keeps its role", () => {
    const { rerender } = render(<Alert testId="alert">Message</Alert>)
    expect(screen.getByRole("alert")).toBe(screen.getByTestId("alert"))
    rerender(
      <Alert markup="p" testId="alert">
        Message
      </Alert>
    )
    expect(screen.getByRole("alert")).toBe(screen.getByTestId("alert"))
    rerender(
      <Alert markup="h2" testId="alert">
        Message
      </Alert>
    )
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.getByRole("heading", { level: 2 })).toBe(
      screen.getByTestId("alert")
    )
  })

  it("forwards a custom inline style", () => {
    render(
      <Alert testId="alert" style={{ color: "red" }}>
        Message
      </Alert>
    )
    expect(screen.getByTestId("alert")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    })
  })
})
