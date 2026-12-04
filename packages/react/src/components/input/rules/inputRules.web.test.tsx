import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputRule } from "../rule/inputRule.web"
import { InputRules } from "./inputRules.web"

describe("InputRules web", () => {
  it("is a named list of its rules", () => {
    render(
      <InputRules accessibilityLabel="Password requirements">
        <InputRule>Eight characters</InputRule>
        <InputRule valid>A number</InputRule>
      </InputRules>
    )
    const list = screen.getByRole("list", { name: "Password requirements" })
    expect(list.tagName).toBe("UL")
    expect(list).toHaveClass("input-rules")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("forwards the ref, the class name and the identifiers", () => {
    const ref = createRef<HTMLUListElement>()
    render(
      <InputRules ref={ref} testId="rules" id="rules-id" className="custom" />
    )
    expect(ref.current).toBe(screen.getByTestId("rules"))
    expect(ref.current).toHaveAttribute("id", "rules-id")
    expect(ref.current).toHaveClass("custom")
  })
})
