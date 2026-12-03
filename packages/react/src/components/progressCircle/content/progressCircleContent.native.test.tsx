import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { ProgressCircle } from "../progressCircle.native"
import { ProgressCircleContent } from "./progressCircleContent.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressCircleContent native", () => {
  it("centers its content over the ring, hidden from assistive technologies", async () => {
    await render(
      <ProgressCircle value={25}>
        <ProgressCircleContent
          testId="content"
          id="content-id"
          style={{ margin: 4 }}
        >
          <Text>Center</Text>
        </ProgressCircleContent>
      </ProgressCircle>
    )
    const content = screen.getByTestId("content", {
      includeHiddenElements: true,
    })
    expect(content.props.nativeID).toBe("content-id")
    expect(content.props.accessibilityElementsHidden).toBe(true)
    expect(flatten(content)).toMatchObject({
      position: "absolute",
      alignItems: "center",
      justifyContent: "center",
      margin: 4,
    })
    expect(
      screen.getByText("Center", { includeHiddenElements: true })
    ).toBeTruthy()
  })
})
