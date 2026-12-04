import { render, screen } from "@testing-library/react-native"
import type { TestInstance } from "test-renderer"

import { theme } from "../../../constants/theme"
import { InputProgressBar } from "../progressBar/inputProgressBar.native"
import { InputRule } from "../rule/inputRule.native"
import { InputRules } from "../rules/inputRules.native"
import { InputSecurity } from "./inputSecurity.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const bar = () => screen.getByRole("progressbar")
const fill = () => bar().children[0] as unknown as TestInstance
const color = () =>
  flatten((fill().children as unknown as TestInstance[])[0]).backgroundColor

describe("InputSecurity native", () => {
  it("fills the progress bar from the valid rules, with no value to pass", async () => {
    await render(
      <InputSecurity testId="security">
        <InputProgressBar accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
          <InputRule valid>Two</InputRule>
          <InputRule>Three</InputRule>
          <InputRule>Four</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(bar().props.accessibilityValue).toEqual({
      min: 0,
      max: 4,
      now: 2,
      text: undefined,
    })
    expect(color()).toBe(theme.colors.light.colorError)
    expect(screen.getByTestId("security")).toHaveStyle({
      gap: theme.spacings.spacingXs,
    })
  })

  it("follows the rules when they change", async () => {
    const result = await render(
      <InputSecurity>
        <InputProgressBar accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
          <InputRule valid>Two</InputRule>
          <InputRule>Three</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(color()).toBe(theme.colors.light.colorWarning)
    await result.rerender(
      <InputSecurity>
        <InputProgressBar accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
          <InputRule valid>Two</InputRule>
          <InputRule valid>Three</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(color()).toBe(theme.colors.light.colorSuccess)
  })

  it("lets an explicit value and max win, and applies a caller style last", async () => {
    await render(
      <InputSecurity testId="security" style={{ gap: 20 }}>
        <InputProgressBar value={1} max={10} accessibilityLabel="Strength" />
        <InputRules>
          <InputRule valid>One</InputRule>
        </InputRules>
      </InputSecurity>
    )
    expect(bar().props.accessibilityValue).toMatchObject({ max: 10, now: 1 })
    expect(screen.getByTestId("security")).toHaveStyle({ gap: 20 })
  })
})
