import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../../contexts/trilogyContext.web"
import { ModalTitleMarkup } from "./modalTitle.types"
import { ModalTitle } from "./modalTitle.web"

describe("ModalTitle web", () => {
  it("uses Title typography and an h1 by default", () => {
    render(<ModalTitle>Hello</ModalTitle>)
    expect(
      screen.getByRole("heading", { level: 1, name: "Hello" })
    ).toHaveClass("title", "title--size-xxl", "modal-title")
  })

  it.each(Object.values(ModalTitleMarkup))("renders markup %s", (markup) => {
    render(
      <ModalTitle markup={markup} testId="title">
        Hello
      </ModalTitle>
    )
    expect(screen.getByTestId("title").tagName.toLowerCase()).toBe(markup)
  })

  it("accepts a string literal and forwards id, ref, style and hashed classes", () => {
    const ref = createRef<HTMLHeadingElement>()
    render(
      <TrilogyContextProvider mangled hash="test">
        <ModalTitle
          ref={ref}
          id="heading"
          testId="heading"
          markup="h3"
          className="extra"
          style={{ opacity: 0.5 }}
        >
          Hello
        </ModalTitle>
      </TrilogyContextProvider>
    )
    const heading = screen.getByRole("heading", { level: 3, name: "Hello" })
    expect(heading).toHaveAttribute("id", "heading")
    expect(heading).toHaveClass(
      "title_test",
      "title--size-xxl_test",
      "modal-title_test",
      "extra_test"
    )
    expect(heading).toHaveStyle({ opacity: "0.5" })
    expect(ref.current).toBe(heading)
  })
})
