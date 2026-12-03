import { render, screen } from "@testing-library/react-native"

import { ProgressCircle } from "../progressCircle.native"
import { ProgressCircleValue } from "./progressCircleValue.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressCircleValue native", () => {
  it("shows the current value, with id and style", async () => {
    await render(
      <ProgressCircle value={56}>
        <ProgressCircleValue
          testId="value"
          id="value-id"
          style={{ color: "red" }}
        />
      </ProgressCircle>
    )
    const value = screen.getByTestId("value")
    expect(value).toHaveTextContent("56")
    expect(value.props.nativeID).toBe("value-id")
    expect(flatten(value)).toMatchObject({ color: "red", textAlign: "center" })
  })

  it("fails outside a ProgressCircle", async () => {
    const error = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined)
    await expect(render(<ProgressCircleValue />)).rejects.toThrow(
      "inside a ProgressCircle"
    )
    error.mockRestore()
  })
})
