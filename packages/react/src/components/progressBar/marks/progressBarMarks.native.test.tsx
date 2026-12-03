import { render, screen } from "@testing-library/react-native"

import { ProgressBarMark } from "../mark/progressBarMark.native"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarMarks } from "./progressBarMarks.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }

describe("ProgressBarMarks native", () => {
  it("holds the marks, hidden from assistive technologies", async () => {
    await render(
      <ProgressBar value={40}>
        <ProgressBarMarks testId="marks">
          <ProgressBarMark value={50}>Half</ProgressBarMark>
        </ProgressBarMarks>
      </ProgressBar>
    )
    expect(screen.getByText("Half", hidden)).toBeTruthy()
    expect(screen.queryByText("Half")).toBeNull()
    expect(
      screen.getByTestId("marks", hidden).props.accessibilityElementsHidden
    ).toBe(true)
  })

  it("forwards id and style", async () => {
    await render(
      <ProgressBar value={40}>
        <ProgressBarMarks id="marks-id" testId="marks" style={{ margin: 4 }} />
      </ProgressBar>
    )
    const marks = screen.getByTestId("marks", hidden)
    expect(marks.props.nativeID).toBe("marks-id")
    expect(flatten(marks)).toMatchObject({ margin: 4 })
  })
})
