import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarLabel } from "./progressBarLabel.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressBarLabel native", () => {
  it("renders its content in the primary text style", async () => {
    await render(
      <ProgressBar value={40}>
        <ProgressBarLabel testId="label">Upload progress</ProgressBarLabel>
      </ProgressBar>
    )
    const label = screen.getByTestId("label", { includeHiddenElements: true })
    expect(label).toHaveTextContent("Upload progress")
    expect(flatten(label)).toMatchObject({
      color: theme.colors.light.colorPrimary,
      fontSize: theme.fonts.fontSizeBase,
    })
  })

  it("applies the caller style last", async () => {
    await render(
      <ProgressBar value={40}>
        <ProgressBarLabel testId="label" style={{ color: "red" }}>
          Upload
        </ProgressBarLabel>
      </ProgressBar>
    )
    expect(
      flatten(screen.getByTestId("label", { includeHiddenElements: true }))
    ).toMatchObject({ color: "red" })
  })
})
