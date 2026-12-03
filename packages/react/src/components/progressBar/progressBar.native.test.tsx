import { render, screen } from "@testing-library/react-native"
import type { TestInstance } from "test-renderer"

import { theme } from "../../constants/theme"
import { ProgressBarItem } from "./item/progressBarItem.native"
import { ProgressBarItems } from "./items/progressBarItems.native"
import { ProgressBarLabel } from "./label/progressBarLabel.native"
import { ProgressBarMark } from "./mark/progressBarMark.native"
import { ProgressBarMarks } from "./marks/progressBarMarks.native"
import { ProgressBar } from "./progressBar.native"
import { ProgressBarValue } from "./value/progressBarValue.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }
const bar = () => screen.getByRole("progressbar")
const fill = () => bar().children[0] as unknown as TestInstance
const itemNodes = () => fill().children as unknown as TestInstance[]
const colors = () => itemNodes().map((item) => flatten(item).backgroundColor)

describe("ProgressBar native", () => {
  it("renders a progressbar with its value, min and max", async () => {
    await render(<ProgressBar value={40} />)
    expect(bar().props.accessibilityValue).toEqual({
      min: 0,
      max: 100,
      now: 40,
      text: undefined,
    })
  })

  describe("value shorthand", () => {
    it("draws one primary segment", async () => {
      await render(<ProgressBar value={40} />)
      expect(colors()).toEqual([theme.colors.light.colorPrimary])
    })

    it("uses the color prop", async () => {
      await render(<ProgressBar value={40} color="success" />)
      expect(colors()).toEqual([theme.colors.light.colorSuccess])
    })

    it("sizes the fill from the value, min and max", async () => {
      await render(<ProgressBar value={25} min={50} max={150} />)
      expect(bar().props.accessibilityValue.now).toBe(75)
      expect(flatten(fill())).toMatchObject({ width: "25%" })
    })

    it("draws an empty bar without value or items", async () => {
      await render(<ProgressBar />)
      expect(itemNodes()).toHaveLength(0)
      expect(bar().props.accessibilityValue.now).toBe(0)
    })
  })

  describe("items", () => {
    it("stacks one segment per item, sized by their value", async () => {
      await render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={20} />
            <ProgressBarItem value={30} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(itemNodes().map((item) => flatten(item).flexGrow)).toEqual([
        0.1, 0.2, 0.3,
      ])
      expect(bar().props.accessibilityValue.now).toBe(60)
    })

    it("cycles through the default colors by position", async () => {
      await render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={10} />
            <ProgressBarItem value={10} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(colors()).toEqual([
        theme.colors.light.colorPrimary,
        theme.colors.light.colorInformation,
        theme.colors.light.colorSuccess,
      ])
    })

    it("applies the color of each item", async () => {
      await render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} color="error" />
            <ProgressBarItem value={10} color="brand" />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(colors()).toEqual([
        theme.colors.light.colorError,
        theme.colors.light.colorBrand,
      ])
    })

    it("never fills past max", async () => {
      await render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={70} />
            <ProgressBarItem value={70} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(bar().props.accessibilityValue.now).toBe(100)
    })

    it("ignores the value shorthand when there are items", async () => {
      await render(
        <ProgressBar value={90}>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(itemNodes()).toHaveLength(1)
      expect(bar().props.accessibilityValue.now).toBe(10)
    })
  })

  describe("label and value", () => {
    it("names the progressbar with the label", async () => {
      await render(
        <ProgressBar value={40}>
          <ProgressBarLabel>Upload</ProgressBarLabel>
        </ProgressBar>
      )
      expect(screen.getByRole("progressbar", { name: "Upload" })).toBeTruthy()
      expect(screen.getByText("Upload", hidden)).toBeTruthy()
    })

    it("uses accessibilityLabel without a label", async () => {
      await render(<ProgressBar value={40} accessibilityLabel="Storage used" />)
      expect(
        screen.getByRole("progressbar", { name: "Storage used" })
      ).toBeTruthy()
    })

    it("hides the visual label and value from assistive technologies", async () => {
      await render(
        <ProgressBar>
          <ProgressBarLabel>Upload</ProgressBarLabel>
          <ProgressBarValue />
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={20} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(screen.getByText("30", hidden)).toBeTruthy()
      expect(screen.queryByText("30")).toBeNull()
      expect(screen.queryByText("Upload")).toBeNull()
    })

    it("formats the displayed and spoken value with getValueText", async () => {
      await render(
        <ProgressBar
          value={65}
          getValueText={(current, max) => `${current} of ${max} GB`}
        >
          <ProgressBarValue />
        </ProgressBar>
      )
      expect(screen.getByText("65 of 100 GB", hidden)).toBeTruthy()
      expect(bar().props.accessibilityValue.text).toBe("65 of 100 GB")
    })
  })

  it("puts the shorthand bar before the marks", async () => {
    await render(
      <ProgressBar value={40}>
        <ProgressBarLabel>Upload</ProgressBarLabel>
        <ProgressBarMarks testId="marks">
          <ProgressBarMark value={50} />
        </ProgressBarMarks>
      </ProgressBar>
    )
    const root = screen.getByTestId("marks", hidden).parent as TestInstance
    const names = root.children.map(
      (child) =>
        (child as TestInstance).props.testID ??
        (child as TestInstance).props.accessibilityRole
    )
    expect(names).toEqual([undefined, "progressbar", "marks"])
  })

  it("forwards id, testId and style to the root", async () => {
    await render(
      <ProgressBar
        value={40}
        id="upload"
        testId="progress"
        style={{ margin: 4 }}
      />
    )
    const root = screen.getByTestId("progress")
    expect(root.props.nativeID).toBe("upload")
    expect(flatten(root)).toMatchObject({ margin: 4 })
  })
})
