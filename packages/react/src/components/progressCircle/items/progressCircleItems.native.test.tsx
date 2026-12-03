import { render, screen } from "@testing-library/react-native"

import { ProgressCircleItem } from "../item/progressCircleItem.native"
import { ProgressCircle } from "../progressCircle.native"
import { ProgressCircleItems } from "./progressCircleItems.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressCircleItems native", () => {
  it("is the progressbar of the circle and holds its items", async () => {
    await render(
      <ProgressCircle min={10} max={60}>
        <ProgressCircleItems testId="ring">
          <ProgressCircleItem value={20} testId="arc" />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const ring = screen.getByRole("progressbar")
    expect(ring).toBe(screen.getByTestId("ring"))
    expect(ring.props.accessibilityValue).toEqual({
      min: 10,
      max: 60,
      now: 30,
      text: undefined,
    })
    expect(
      screen.getByTestId("arc", { includeHiddenElements: true })
    ).toBeTruthy()
  })

  it("forwards id and style", async () => {
    await render(
      <ProgressCircle>
        <ProgressCircleItems id="ring-id" testId="ring" style={{ margin: 4 }}>
          <ProgressCircleItem value={20} />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const ring = screen.getByTestId("ring")
    expect(ring.props.nativeID).toBe("ring-id")
    expect(flatten(ring)).toMatchObject({ margin: 4, width: 120 })
  })
})
