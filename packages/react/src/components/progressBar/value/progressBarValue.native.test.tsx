import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarValue } from "./progressBarValue.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }

describe("ProgressBarValue native", () => {
  it("shows the current value in bold, pushed to the right", async () => {
    await render(
      <ProgressBar value={56}>
        <ProgressBarValue testId="value" />
      </ProgressBar>
    )
    const value = screen.getByTestId("value", hidden)
    expect(value).toHaveTextContent("56")
    expect(flatten(value)).toMatchObject({
      marginLeft: "auto",
      fontWeight: String(theme.fonts.fontWeightBold),
    })
  })

  it("shows its children instead of the value, with id and style", async () => {
    await render(
      <ProgressBar value={56}>
        <ProgressBarValue testId="value" id="value-id" style={{ color: "red" }}>
          56 of 100
        </ProgressBarValue>
      </ProgressBar>
    )
    const value = screen.getByTestId("value", hidden)
    expect(value).toHaveTextContent("56 of 100")
    expect(value.props.nativeID).toBe("value-id")
    expect(flatten(value)).toMatchObject({ color: "red" })
  })
})
