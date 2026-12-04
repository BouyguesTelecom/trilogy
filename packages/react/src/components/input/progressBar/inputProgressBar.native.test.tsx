import { render, screen } from "@testing-library/react-native"
import type { TestInstance } from "test-renderer"

import { theme } from "../../../constants/theme"
import { InputProgressBar } from "./inputProgressBar.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const bar = () => screen.getByRole("progressbar")
const fill = () => bar().children[0] as unknown as TestInstance
const color = () =>
  flatten((fill().children as unknown as TestInstance[])[0]).backgroundColor

describe("InputProgressBar native", () => {
  it("is a named progressbar over the scale from 0 to max", async () => {
    await render(
      <InputProgressBar
        value={2}
        max={4}
        accessibilityLabel="Password strength"
      />
    )
    expect(bar().props.accessibilityLabel).toBe("Password strength")
    expect(bar().props.accessibilityValue).toEqual({
      min: 0,
      max: 4,
      now: 2,
      text: undefined,
    })
  })

  it.each([
    [1, theme.colors.light.colorError],
    [2, theme.colors.light.colorError],
    [3, theme.colors.light.colorWarning],
    [4, theme.colors.light.colorSuccess],
  ])(
    "with %i of 4 satisfied, uses the matching color",
    async (value, expected) => {
      await render(
        <InputProgressBar value={value} max={4} accessibilityLabel="Strength" />
      )
      expect(color()).toBe(expected)
    }
  )

  it("applies a caller-provided style last", async () => {
    await render(
      <InputProgressBar
        value={1}
        max={2}
        testId="strength"
        accessibilityLabel="Strength"
        style={{ marginTop: 12 }}
      />
    )
    expect(flatten(screen.getByTestId("strength")).marginTop).toBe(12)
  })
})
