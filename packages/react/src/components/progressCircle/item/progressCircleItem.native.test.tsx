import { render, screen } from "@testing-library/react-native"

import { ProgressCircleItems } from "../items/progressCircleItems.native"
import { ProgressCircle } from "../progressCircle.native"
import { ProgressCircleItem } from "./progressCircleItem.native"

describe("ProgressCircleItem native", () => {
  it("draws its arc on the ring of the circle", async () => {
    await render(
      <ProgressCircle size="small">
        <ProgressCircleItems>
          <ProgressCircleItem value={50} testId="arc" id="arc-id" />
        </ProgressCircleItems>
      </ProgressCircle>
    )
    const arc = screen.getByTestId("arc", { includeHiddenElements: true })
    expect(Number(arc.props.r)).toBe(38)
    expect(Number(arc.props.cx)).toBe(40)
    expect(Number(arc.props.strokeWidth)).toBe(4)
  })

  it("fails outside a ProgressCircleItems", async () => {
    const error = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined)
    await expect(
      render(
        <ProgressCircle>
          <ProgressCircleItem value={50} />
        </ProgressCircle>
      )
    ).rejects.toThrow("direct child of ProgressCircleItems")
    error.mockRestore()
  })
})
