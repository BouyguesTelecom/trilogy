import { render, screen } from "@testing-library/react-native"

import { theme } from "../../../constants/theme"
import { TextColor } from "../../text/text.types"
import { ProgressBarItems } from "../items/progressBarItems.native"
import { ProgressBar } from "../progressBar.native"
import { ProgressBarItem } from "./progressBarItem.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

describe("ProgressBarItem native", () => {
  it("fills its share of the bar", async () => {
    await render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem value={25} testId="item" />
        </ProgressBarItems>
      </ProgressBar>
    )
    expect(flatten(screen.getByTestId("item"))).toMatchObject({
      flexGrow: 0.25,
      backgroundColor: theme.colors.light.colorPrimary,
    })
  })

  it.each([
    [TextColor.error, theme.colors.light.colorError],
    [TextColor.success, theme.colors.light.colorSuccess],
    [TextColor.inverse, theme.colors.light.colorInverse],
  ])("applies the %s color", async (color, expected) => {
    await render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem value={25} color={color} testId="item" />
        </ProgressBarItems>
      </ProgressBar>
    )
    expect(flatten(screen.getByTestId("item"))).toMatchObject({
      backgroundColor: expected,
    })
  })

  it("forwards id and style, the style winning", async () => {
    await render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem
            value={25}
            id="item-id"
            testId="item"
            style={{ opacity: 0.5, flexGrow: 3 }}
          />
        </ProgressBarItems>
      </ProgressBar>
    )
    const item = screen.getByTestId("item")
    expect(item.props.nativeID).toBe("item-id")
    expect(flatten(item)).toMatchObject({ opacity: 0.5, flexGrow: 3 })
  })
})
