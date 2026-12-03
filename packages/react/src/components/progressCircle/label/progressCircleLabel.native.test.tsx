import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { ProgressCircle } from "../progressCircle.native"
import { ProgressCircleLabel } from "./progressCircleLabel.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressCircleLabel native", () => {
  it("shows its children in the regular weight, with id and style", async () => {
    await render(
      <ProgressCircle value={56}>
        <ProgressCircleLabel
          testId="label"
          id="label-id"
          style={{ color: "red" }}
        >
          /50 Go
        </ProgressCircleLabel>
      </ProgressCircle>
    )
    const label = screen.getByTestId("label")
    expect(label).toHaveTextContent("/50 Go")
    expect(label.props.nativeID).toBe("label-id")
    expect(flatten(label)).toMatchObject({
      color: "red",
      fontWeight: String(theme.fonts.fontWeightRegular),
    })
  })
})
