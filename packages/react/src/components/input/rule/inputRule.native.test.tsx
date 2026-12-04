import { render, screen } from "@testing-library/react-native"
import { processColor, Text } from "react-native"

import { theme } from "../../../constants/theme"
import { InputRules } from "../rules/inputRules.native"
import { InputRule } from "./inputRule.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const hidden = { includeHiddenElements: true }
const color = (node: { props: { style?: unknown } }) =>
  processColor(flatten(node).color as string)

describe("InputRule native", () => {
  it("is a list item exposing its text and its state", async () => {
    await render(<InputRule testId="rule">Eight characters</InputRule>)
    const rule = screen.getByTestId("rule")
    expect(rule.props.role).toBe("listitem")
    expect(rule.props.accessible).toBe(true)
    expect(rule.props.accessibilityValue).toEqual({ text: "Not met" })
    expect(screen.getByText("Eight characters")).toBeTruthy()
  })

  it("is satisfied with `valid`", async () => {
    await render(
      <InputRule testId="rule" valid>
        Eight characters
      </InputRule>
    )
    expect(screen.getByTestId("rule").props.accessibilityValue).toEqual({
      text: "Met",
    })
    expect(screen.getByText("✓", hidden)).toBeTruthy()
  })

  it("draws the icon in the success color when satisfied, secondary otherwise", async () => {
    const result = await render(<InputRule valid>Rule</InputRule>)
    expect(color(screen.getByText("✓", hidden))).toBe(
      processColor(theme.colors.light.colorSuccess)
    )
    await result.rerender(<InputRule>Rule</InputRule>)
    expect(color(screen.getByText("✕", hidden))).toBe(
      processColor(theme.colors.light.colorSecondary)
    )
  })

  it("lets the state texts and the name be replaced", async () => {
    await render(
      <InputRule
        testId="rule"
        valid
        validLabel="Rempli"
        accessibilityLabel="Huit caractères"
      >
        Rule
      </InputRule>
    )
    const rule = screen.getByTestId("rule")
    expect(rule.props.accessibilityValue).toEqual({ text: "Rempli" })
    expect(rule.props.accessibilityLabel).toBe("Huit caractères")
  })

  it("takes half of the list and lets a long text wrap inside it", async () => {
    await render(
      <InputRule testId="rule">A requirement with a very long text</InputRule>
    )
    expect(flatten(screen.getByTestId("rule"))).toMatchObject({
      width: "50%",
      alignItems: "flex-start",
      paddingRight: theme.spacings.spacingXs,
    })
    expect(
      flatten(screen.getByText("A requirement with a very long text"))
        .flexShrink
    ).toBe(1)
  })

  it("applies a caller-provided style last", async () => {
    await render(<InputRule testId="rule" style={{ gap: 20 }} />)
    expect(screen.getByTestId("rule")).toHaveStyle({ gap: 20 })
  })

  describe("icons", () => {
    it("uses the icons of its InputRules, hidden from assistive technologies", async () => {
      await render(
        <InputRules validIcon={<Text>OK</Text>} invalidIcon={<Text>KO</Text>}>
          <InputRule valid>One</InputRule>
          <InputRule>Two</InputRule>
        </InputRules>
      )
      expect(screen.getByText("OK", hidden)).toBeTruthy()
      expect(screen.getByText("KO", hidden)).toBeTruthy()
      expect(screen.queryByText("✓", hidden)).toBeNull()
      const [icon] = screen.getAllByTestId("input-rule-icon", hidden)
      expect(icon.props.accessibilityElementsHidden).toBe(true)
      expect(icon.props.importantForAccessibility).toBe("no-hide-descendants")
    })

    it("lets a rule set its own icon over the one of its InputRules", async () => {
      await render(
        <InputRules validIcon={<Text>LIST</Text>}>
          <InputRule valid validIcon={<Text>OWN</Text>}>
            One
          </InputRule>
        </InputRules>
      )
      expect(screen.getByText("OWN", hidden)).toBeTruthy()
      expect(screen.queryByText("LIST", hidden)).toBeNull()
    })

    it("keeps the default cross for the state with no icon", async () => {
      await render(
        <InputRules validIcon={<Text>OK</Text>}>
          <InputRule>Two</InputRule>
        </InputRules>
      )
      expect(screen.getByText("✕", hidden)).toBeTruthy()
    })
  })
})
