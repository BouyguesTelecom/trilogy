import { fireEvent, render, screen } from "@testing-library/react-native"

import { ProgressBarMarks } from "../marks/progressBarMarks.native"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarMark } from "./progressBarMark.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }

const inBar = (
  mark: React.ReactNode,
  props: { min?: number; max?: number } = {}
) =>
  render(
    <ProgressBar value={40} {...props}>
      <ProgressBarMarks>{mark}</ProgressBarMarks>
    </ProgressBar>
  )

describe("ProgressBarMark native", () => {
  it("shows its value by default", async () => {
    await inBar(<ProgressBarMark value={50} />)
    expect(screen.getByText("50", hidden)).toBeTruthy()
  })

  it("shows its children instead of the value", async () => {
    await inBar(<ProgressBarMark value={50}>Half</ProgressBarMark>)
    expect(screen.getByText("Half", hidden)).toBeTruthy()
  })

  it.each([
    [0, "0%"],
    [50, "50%"],
    [150, "100%"],
  ])("places %s at %s of the scale", async (value, left) => {
    await inBar(<ProgressBarMark value={value} testId="mark" />)
    expect(flatten(screen.getByTestId("mark", hidden))).toMatchObject({ left })
  })

  it("measures its place from min and centers on its width once measured", async () => {
    await inBar(<ProgressBarMark value={70} testId="mark" />, {
      min: 20,
      max: 120,
    })
    const mark = () => screen.getByTestId("mark", hidden)
    await fireEvent(mark(), "layout", {
      nativeEvent: { layout: { x: 0, y: 0, width: 40, height: 20 } },
    })
    expect(flatten(mark())).toMatchObject({
      left: "50%",
      transform: [{ translateX: -20 }],
    })
  })

  it("forwards id and style, the style winning", async () => {
    await inBar(
      <ProgressBarMark
        value={50}
        id="mark-id"
        testId="mark"
        style={{ left: 10, opacity: 0.5 }}
      />
    )
    const mark = screen.getByTestId("mark", hidden)
    expect(mark.props.nativeID).toBe("mark-id")
    expect(flatten(mark)).toMatchObject({ left: 10, opacity: 0.5 })
  })
})
