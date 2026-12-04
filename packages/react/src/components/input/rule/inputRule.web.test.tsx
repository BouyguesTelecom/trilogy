import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InputRules } from "../rules/inputRules.web"
import { InputRule } from "./inputRule.web"

describe("InputRule web", () => {
  it("is a list item with its text and a hidden icon", () => {
    render(<InputRule testId="rule">Eight characters</InputRule>)
    const rule = screen.getByTestId("rule")
    expect(rule.tagName).toBe("LI")
    expect(rule).toHaveClass("input-rule")
    expect(screen.getByText("Eight characters")).toBeInTheDocument()
    expect(rule.querySelector(".input-rule-icon")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("is not satisfied by default and says so in text", () => {
    render(<InputRule testId="rule">Eight characters</InputRule>)
    expect(screen.getByTestId("rule")).not.toHaveClass("input-rule--valid")
    expect(screen.getByText("Not met")).toHaveClass("input-rule-state")
    expect(screen.getByTestId("rule")).toHaveTextContent("✕")
  })

  it("is satisfied with `valid`, in a modifier class, an icon and text", () => {
    render(
      <InputRule testId="rule" valid>
        Eight characters
      </InputRule>
    )
    expect(screen.getByTestId("rule")).toHaveClass("input-rule--valid")
    expect(screen.getByText("Met")).toHaveClass("input-rule-state")
    expect(screen.getByTestId("rule")).toHaveTextContent("✓")
  })

  it("forwards custom data attributes", () => {
    render(
      <InputRule
        testId="rule"
        dataAttribute={{ "data-security-rule": "length" }}
      >
        Length
      </InputRule>
    )
    expect(screen.getByTestId("rule")).toHaveAttribute(
      "data-security-rule",
      "length"
    )
  })

  it("lets the state texts be translated", () => {
    render(
      <>
        <InputRule valid validLabel="Rempli">
          Huit caractères
        </InputRule>
        <InputRule invalidLabel="À remplir">Un chiffre</InputRule>
      </>
    )
    expect(screen.getByText("Rempli")).toBeInTheDocument()
    expect(screen.getByText("À remplir")).toBeInTheDocument()
  })

  it("forwards the ref, the class name and the style", () => {
    const ref = createRef<HTMLLIElement>()
    render(
      <InputRule
        ref={ref}
        testId="rule"
        className="custom"
        style={{ marginTop: 4 }}
      />
    )
    expect(ref.current).toBe(screen.getByTestId("rule"))
    expect(ref.current).toHaveClass("custom")
    expect(ref.current).toHaveStyle({ marginTop: "4px" })
  })

  describe("icons", () => {
    const iconOf = (testId: string) =>
      screen.getByTestId(testId).querySelector(".input-rule-icon")

    it("uses the icons of its InputRules, hidden from assistive technologies", () => {
      render(
        <InputRules
          validIcon={<i data-testid="ok" />}
          invalidIcon={<i data-testid="ko" />}
        >
          <InputRule testId="valid" valid>
            One
          </InputRule>
          <InputRule testId="invalid">Two</InputRule>
        </InputRules>
      )
      expect(iconOf("valid")).toContainElement(screen.getByTestId("ok"))
      expect(iconOf("invalid")).toContainElement(screen.getByTestId("ko"))
      expect(iconOf("valid")).toHaveAttribute("aria-hidden", "true")
      expect(iconOf("valid")).not.toHaveTextContent("✓")
    })

    it("lets a rule set its own icon over the one of its InputRules", () => {
      render(
        <InputRules validIcon={<i data-testid="list" />}>
          <InputRule testId="rule" valid validIcon={<i data-testid="own" />}>
            One
          </InputRule>
        </InputRules>
      )
      expect(screen.getByTestId("own")).toBeInTheDocument()
      expect(screen.queryByTestId("list")).toBeNull()
    })

    it("keeps the default check mark and cross for the state with no icon", () => {
      render(
        <InputRules validIcon={<i data-testid="ok" />}>
          <InputRule testId="invalid">Two</InputRule>
        </InputRules>
      )
      expect(iconOf("invalid")).toHaveTextContent("✕")
    })

    it("takes an icon without any InputRules", () => {
      render(
        <InputRule testId="rule" valid validIcon="+">
          One
        </InputRule>
      )
      expect(iconOf("rule")).toHaveTextContent("+")
    })
  })
})
