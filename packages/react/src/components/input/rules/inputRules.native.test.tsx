import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { InputRule } from "../rule/inputRule.native"
import { InputRules } from "./inputRules.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("InputRules native", () => {
  it("is a named list of its rules", async () => {
    await render(
      <InputRules accessibilityLabel="Password requirements" testId="rules">
        <InputRule>Eight characters</InputRule>
        <InputRule valid>A number</InputRule>
      </InputRules>
    )
    const list = screen.getByTestId("rules")
    expect(list.props.role).toBe("list")
    expect(list.props.accessibilityLabel).toBe("Password requirements")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("wraps its rules in rows of two and applies a caller-provided style last", async () => {
    await render(<InputRules testId="rules" style={{ rowGap: 20 }} />)
    expect(screen.getByTestId("rules")).toHaveStyle({ rowGap: 20 })
    await render(<InputRules testId="default" />)
    expect(screen.getByTestId("default")).toHaveStyle({
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: theme.spacings.spacingXxs,
    })
  })

  it("takes the full width of its container", async () => {
    await render(<InputRules testId="rules" />)
    expect(screen.getByTestId("rules")).toHaveStyle({
      alignSelf: "stretch",
      width: "100%",
    })
  })

  it("keeps the icon next to the text, at the start of the first column and at the end of the second", async () => {
    await render(
      <InputRules>
        {["One", "Two", "Three", "Four", "Five"].map((label) => (
          <InputRule key={label} testId={label}>
            {label}
          </InputRule>
        ))}
      </InputRules>
    )
    const ends = ["One", "Two", "Three", "Four", "Five"].map((label) => [
      flatten(screen.getByTestId(label)).paddingRight,
      flatten(screen.getByText(label)).textAlign,
    ])
    expect(ends).toEqual([
      [theme.spacings.spacingXs, undefined],
      [0, "right"],
      [theme.spacings.spacingXs, undefined],
      [0, "right"],
      [theme.spacings.spacingXs, undefined],
    ])
    for (const [label, direction] of [
      ["One", "row"],
      ["Two", "row-reverse"],
      ["Three", "row"],
      ["Four", "row-reverse"],
    ]) {
      expect(flatten(screen.getByTestId(label)).flexDirection).toBe(direction)
    }
  })

  it("keeps the order and the column of its rules when they are reordered", async () => {
    const rules = (labels: string[]) => (
      <InputRules>
        {labels.map((label) => (
          <InputRule key={label} testId={label}>
            {label}
          </InputRule>
        ))}
      </InputRules>
    )
    const result = await render(rules(["a", "b"]))
    await result.rerender(rules(["b", "a"]))
    expect(
      screen.getAllByRole("listitem").map((node) => node.props.testID)
    ).toEqual(["b", "a"])
    expect(flatten(screen.getByText("a")).textAlign).toBe("right")
  })
})
