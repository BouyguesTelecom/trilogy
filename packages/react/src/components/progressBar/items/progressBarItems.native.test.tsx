import { render, screen } from "@testing-library/react-native"

import { ProgressBarItem } from "../item/progressBarItem.native"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarItems } from "./progressBarItems.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressBarItems native", () => {
  it("is the progressbar of the bar and holds its items", async () => {
    await render(
      <ProgressBar min={10} max={60}>
        <ProgressBarItems testId="track">
          <ProgressBarItem value={20} />
        </ProgressBarItems>
      </ProgressBar>
    )
    const track = screen.getByRole("progressbar")
    expect(track).toBe(screen.getByTestId("track"))
    expect(track.props.accessibilityValue).toEqual({
      min: 10,
      max: 60,
      now: 30,
      text: undefined,
    })
    expect(flatten(track)).toMatchObject({ overflow: "hidden", width: "100%" })
  })

  it("forwards id and style", async () => {
    await render(
      <ProgressBar>
        <ProgressBarItems id="track-id" testId="track" style={{ margin: 4 }}>
          <ProgressBarItem value={20} />
        </ProgressBarItems>
      </ProgressBar>
    )
    const track = screen.getByTestId("track")
    expect(track.props.nativeID).toBe("track-id")
    expect(flatten(track)).toMatchObject({ margin: 4 })
  })
})
