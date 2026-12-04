import { createRef, useState } from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { InputProgressBar } from "../progressBar/inputProgressBar.web"
import { InputRule } from "../rule/inputRule.web"
import { InputRules } from "../rules/inputRules.web"
import { InputSecurity } from "./inputSecurity.web"

const bar = () => screen.getByRole("progressbar")
const colorOf = () =>
  Array.from(bar().querySelector(".progress-bar-item")?.classList ?? []).find(
    (name) => name.includes("--color-")
  )

describe("InputSecurity web", () => {
  it("stacks its progress bar and its rules", () => {
    render(
      <InputSecurity testId="security">
        <InputProgressBar accessibilityLabel="Strength" />
        <InputRules accessibilityLabel="Rules">
          <InputRule valid>One</InputRule>
        </InputRules>
      </InputSecurity>
    )
    const security = screen.getByTestId("security")
    expect(security).toHaveClass("input-security")
    expect(security.children[0]).toBe(bar().closest(".progress-bar"))
    expect(security.children[1]).toBe(screen.getByRole("list"))
  })

  it("fills the progress bar from the valid rules, with no value to pass", () => {
    render(
      <InputSecurity>
        <InputProgressBar accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
          <InputRule valid>Two</InputRule>
          <InputRule>Three</InputRule>
          <InputRule>Four</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(bar()).toHaveAttribute("aria-valuenow", "2")
    expect(bar()).toHaveAttribute("aria-valuemax", "4")
    expect(colorOf()).toBe("progress-bar-item--color-error")
  })

  it("follows the rules as they change, from error to warning to success", async () => {
    const Example = () => {
      const [count, setCount] = useState(0)
      return (
        <>
          <button onClick={() => setCount((value) => value + 1)}>more</button>
          <InputSecurity>
            <InputProgressBar accessibilityLabel="Strength" />
            <InputRules>
              {[0, 1, 2, 3].map((index) => (
                <InputRule key={index} valid={index < count}>
                  Rule {index}
                </InputRule>
              ))}
            </InputRules>
          </InputSecurity>
        </>
      )
    }
    render(<Example />)
    const user = userEvent.setup()
    expect(bar()).toHaveAttribute("aria-valuenow", "0")
    await user.click(screen.getByText("more"))
    await user.click(screen.getByText("more"))
    expect(bar()).toHaveAttribute("aria-valuenow", "2")
    expect(colorOf()).toBe("progress-bar-item--color-error")
    await user.click(screen.getByText("more"))
    expect(colorOf()).toBe("progress-bar-item--color-warning")
    await user.click(screen.getByText("more"))
    expect(colorOf()).toBe("progress-bar-item--color-success")
  })

  it("lets an explicit value and max win over the rules", () => {
    render(
      <InputSecurity>
        <InputProgressBar value={1} max={10} accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(bar()).toHaveAttribute("aria-valuenow", "1")
    expect(bar()).toHaveAttribute("aria-valuemax", "10")
  })

  it("counts the rules of several lists and ignores other children", () => {
    render(
      <InputSecurity>
        <InputProgressBar accessibilityLabel="Strength" />
        <p>Note</p>
        <InputRules>
          <InputRule valid>One</InputRule>
          <span>Not a rule</span>
        </InputRules>
        <InputRules>
          <InputRule>Two</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(bar()).toHaveAttribute("aria-valuenow", "1")
    expect(bar()).toHaveAttribute("aria-valuemax", "2")
  })

  it("forwards the ref, the class name and the identifiers", () => {
    const ref = createRef<HTMLDivElement>()
    render(<InputSecurity ref={ref} testId="security" className="custom" />)
    expect(ref.current).toBe(screen.getByTestId("security"))
    expect(ref.current).toHaveClass("custom")
  })
})
