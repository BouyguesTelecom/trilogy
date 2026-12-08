import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AlertStatus } from "./alert.types"
import { Alert } from "./alert.web"

describe("Alert web", () => {
  it.each(Object.values(AlertStatus))("applies status %s", (status) => {
    render(<Alert status={status} testId="alert" description="Message" />)
    expect(screen.getByTestId("alert")).toHaveClass("alert", `alert--${status}`)
  })

  it("accepts enum values as JSX string literals", () => {
    render(
      <Alert
        status="success"
        title="Message"
        markupTitle="h2"
        testId="literal-alert"
      />
    )
    expect(screen.getByTestId("literal-alert")).toHaveClass("alert--success")
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Message"
    )
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("alert-title")
  })

  it("composes content and preserves id, class and ref", () => {
    const ref = createRef<HTMLElement>()
    render(
      <Alert
        testId="alert"
        id="alert-id"
        className="extra"
        ref={ref}
        title="Titre"
        description="Description"
        status="success"
      />
    )
    const alert = screen.getByTestId("alert")
    expect(alert).toHaveAttribute("id", "alert-id")
    expect(alert).toHaveClass("alert", "extra")
    expect(alert).not.toHaveClass("alert--information")
    expect(alert.querySelector(".alert-icon i")?.className).toContain(
      "alert-success"
    )
    expect(alert).toHaveTextContent("TitreDescription")
    expect(screen.getByText("Titre")).toHaveClass("alert-title")
    expect(screen.getByText("Description")).toHaveClass("alert-description")
    expect(screen.getByText("Titre").parentElement).toHaveClass("alert-content")
    expect(ref.current).toBe(alert)
  })

  it("preserves custom React content", () => {
    render(<Alert title={<h3>Custom</h3>} description={<div>Detail</div>} />)
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Custom"
    )
    expect(screen.getByText("Detail").tagName).toBe("DIV")
  })

  it("exposes an alert role while preserving child headings", () => {
    render(<Alert testId="alert" title="Message" markupTitle="h2" />)
    expect(screen.getByRole("alert")).toBe(screen.getByTestId("alert"))
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Message"
    )
  })

  it("forwards a custom inline style", () => {
    render(
      <Alert testId="alert" style={{ color: "red" }} description="Message" />
    )
    expect(screen.getByTestId("alert")).toHaveStyle({
      color: "rgb(255, 0, 0)",
    })
  })

  it("defaults to information and renders the information icon", () => {
    render(<Alert testId="alert" description="Message" />)
    const alert = screen.getByTestId("alert")
    expect(alert).toHaveClass("alert", "alert--information")
    expect(alert.querySelector(".alert-icon i")?.className).toContain(
      "alert-information"
    )
  })
})
