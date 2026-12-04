import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AlertMarkup, AlertStatus } from "./alert.types"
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
        markupTitle="h2"
        title="Message"
        testId="literal-alert"
      />
    )
    expect(screen.getByTestId("literal-alert")).toHaveClass("alert--success")
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Message"
    )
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
        icon={<span aria-hidden="true">!</span>}
      />
    )
    const alert = screen.getByTestId("alert")
    expect(alert).toHaveAttribute("id", "alert-id")
    expect(alert).toHaveClass("alert", "extra")
    expect(alert).not.toHaveClass("alert--information")
    expect(alert).toHaveTextContent("!TitreDescription")
    expect(screen.getByText("Titre")).toHaveClass("title", "title--size-base")
    expect(screen.getByText("Description")).toHaveClass("text", "text--size-sm")
    expect(screen.getByText("Titre").parentElement).toHaveClass("alert-content")
    expect(ref.current).toBe(alert)
  })

  it("preserves custom React content", () => {
    render(
      <Alert
        markupTitle="h2"
        markupDescription="h4"
        title={<h3>Custom</h3>}
        description={<div>Detail</div>}
      />
    )
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Custom"
    )
    expect(screen.getByText("Detail").tagName).toBe("DIV")
  })

  it.each(Object.values(AlertMarkup))(
    "renders %s for title and description",
    (markup) => {
      render(
        <Alert
          title="Titre"
          description="Description"
          markupTitle={markup}
          markupDescription={markup}
        />
      )
      expect(screen.getByText("Titre").tagName).toBe(markup.toUpperCase())
      expect(screen.getByText("Description").tagName).toBe(markup.toUpperCase())
      expect(screen.getByRole("alert").tagName).toBe("DIV")
    }
  )

  it("defaults and falls back to paragraphs independently", () => {
    const { rerender } = render(
      <Alert title="Titre" description="Description" />
    )
    expect(screen.getByText("Titre").tagName).toBe("P")
    expect(screen.getByText("Description").tagName).toBe("P")
    rerender(
      <Alert
        title="Titre"
        description="Description"
        markupTitle={"invalid" as AlertMarkup}
        markupDescription={AlertMarkup.h3}
      />
    )
    expect(screen.getByText("Titre").tagName).toBe("P")
    expect(screen.getByText("Description").tagName).toBe("H3")
    rerender(
      <Alert
        title="Titre"
        description="Description"
        markupTitle="h2"
        markupDescription={"invalid" as AlertMarkup}
      />
    )
    expect(screen.getByText("Titre").tagName).toBe("H2")
    expect(screen.getByText("Description").tagName).toBe("P")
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
})
