import { render, screen } from "@testing-library/react-native"
import { processColor } from "react-native"

import { theme } from "../../constants/theme"
import { TextColor } from "../text/text.types"
import { ProgressCircleContent } from "./content/progressCircleContent.native"
import { ProgressCircleItem } from "./item/progressCircleItem.native"
import { ProgressCircleItems } from "./items/progressCircleItems.native"
import { ProgressCircleLabel } from "./label/progressCircleLabel.native"
import { ProgressCircle } from "./progressCircle.native"
import { ProgressCircleSize } from "./progressCircle.types"
import { ProgressCircleValue } from "./value/progressCircleValue.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))

const hidden = { includeHiddenElements: true }
const ring = () => screen.getByRole("progressbar")
const circumference = (diameter: number, stroke: number) =>
  2 * Math.PI * ((diameter - stroke) / 2)
const arcs = () => screen.getAllByTestId(/^arc/, hidden)

describe("ProgressCircle native", () => {
  it("renders a progressbar with its value, min and max", async () => {
    await render(<ProgressCircle value={40} />)
    expect(ring().props.accessibilityValue).toEqual({
      min: 0,
      max: 100,
      now: 40,
      text: undefined,
    })
  })

  describe("size", () => {
    it("defaults to the default size", async () => {
      await render(<ProgressCircle value={40} testId="circle" />)
      expect(flatten(screen.getByTestId("circle"))).toMatchObject({
        width: 120,
        height: 120,
      })
    })

    it.each([
      [ProgressCircleSize.small, 80],
      [ProgressCircleSize.default, 120],
      [ProgressCircleSize.large, 160],
    ])("draws the %s ring at %spx", async (size, diameter) => {
      await render(<ProgressCircle value={25} size={size} testId="circle" />)
      expect(flatten(screen.getByTestId("circle"))).toMatchObject({
        width: diameter,
        height: diameter,
      })
      expect(flatten(ring())).toMatchObject({
        width: diameter,
        height: diameter,
      })
    })
  })

  describe("arcs", () => {
    it("draws one primary arc sized by the value", async () => {
      await render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={25} testId="arc-1" />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      const arc = arcs()[0]
      const c = circumference(120, 8)
      expect(arc.props.strokeDasharray[0]).toBeCloseTo(c * 0.25, 6)
      expect(Number(arc.props.strokeDashoffset)).toBeCloseTo(0, 6)
    })

    it("stacks arcs, each starting where the previous ends", async () => {
      await render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} testId="arc-1" />
            <ProgressCircleItem value={20} testId="arc-2" />
            <ProgressCircleItem value={30} testId="arc-3" />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      const c = circumference(120, 8)
      expect(arcs().map((arc) => arc.props.strokeDasharray[0])).toEqual([
        expect.closeTo(c * 0.1, 6),
        expect.closeTo(c * 0.2, 6),
        expect.closeTo(c * 0.3, 6),
      ])
      expect(arcs().map((arc) => Number(arc.props.strokeDashoffset))).toEqual([
        expect.closeTo(0, 6),
        expect.closeTo(-c * 0.1, 6),
        expect.closeTo(-c * 0.3, 6),
      ])
      expect(ring().props.accessibilityValue.now).toBe(60)
    })

    it("cycles through the default colors by position", async () => {
      await render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} testId="arc-1" />
            <ProgressCircleItem value={10} testId="arc-2" />
            <ProgressCircleItem value={10} testId="arc-3" />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(arcs().map((arc) => arc.props.stroke.payload)).toEqual([
        processColor(theme.colors.light.colorPrimary),
        processColor(theme.colors.light.colorInformation),
        processColor(theme.colors.light.colorSuccess),
      ])
    })

    it.each([
      [TextColor.error, theme.colors.light.colorError],
      [TextColor.brand, theme.colors.light.colorBrand],
    ])("applies the %s color of an item", async (color, expected) => {
      await render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} color={color} testId="arc-1" />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(arcs()[0].props.stroke.payload).toBe(processColor(expected))
    })

    it("never fills past max", async () => {
      await render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={70} />
            <ProgressCircleItem value={70} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(ring().props.accessibilityValue.now).toBe(100)
    })

    it("ignores the value shorthand when there are items", async () => {
      await render(
        <ProgressCircle value={90}>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(ring().props.accessibilityValue.now).toBe(10)
    })

    it("measures the value from min", async () => {
      await render(<ProgressCircle value={25} min={50} max={150} />)
      expect(ring().props.accessibilityValue.now).toBe(75)
    })
  })

  describe("content", () => {
    it("shows the value and the label sized for the circle, hidden from assistive technologies", async () => {
      await render(
        <ProgressCircle
          value={25}
          max={50}
          size="large"
          getValueText={(value) => `${value} Go`}
        >
          <ProgressCircleContent>
            <ProgressCircleValue testId="value" />
            <ProgressCircleLabel testId="label">/50 Go</ProgressCircleLabel>
          </ProgressCircleContent>
        </ProgressCircle>
      )
      expect(screen.getByText("25 Go", hidden)).toBeTruthy()
      expect(screen.getByText("/50 Go", hidden)).toBeTruthy()
      expect(screen.queryByText("25 Go")).toBeNull()
      expect(flatten(screen.getByTestId("value", hidden))).toMatchObject({
        fontSize: theme.fonts.fontSizeXxl,
        fontWeight: String(theme.fonts.fontWeightBold),
      })
      expect(flatten(screen.getByTestId("label", hidden))).toMatchObject({
        fontSize: theme.fonts.fontSizeBase,
      })
      expect(ring().props.accessibilityValue.text).toBe("25 Go")
    })

    it.each([
      [
        ProgressCircleSize.small,
        theme.fonts.fontSizeBase,
        theme.fonts.fontSizeXs,
      ],
      [
        ProgressCircleSize.default,
        theme.fonts.fontSizeLg,
        theme.fonts.fontSizeSm,
      ],
    ])("sizes the text of the %s circle", async (size, value, label) => {
      await render(
        <ProgressCircle value={25} size={size}>
          <ProgressCircleContent>
            <ProgressCircleValue testId="value" />
            <ProgressCircleLabel testId="label">/100</ProgressCircleLabel>
          </ProgressCircleContent>
        </ProgressCircle>
      )
      expect(flatten(screen.getByTestId("value", hidden))).toMatchObject({
        fontSize: value,
      })
      expect(flatten(screen.getByTestId("label", hidden))).toMatchObject({
        fontSize: label,
      })
    })

    it("shows the value children instead of the value", async () => {
      await render(
        <ProgressCircle value={25}>
          <ProgressCircleValue>25 of 100</ProgressCircleValue>
        </ProgressCircle>
      )
      expect(screen.getByText("25 of 100", hidden)).toBeTruthy()
    })
  })

  it("names the circle with accessibilityLabel", async () => {
    await render(
      <ProgressCircle value={25} accessibilityLabel="Storage used" />
    )
    expect(
      screen.getByRole("progressbar", { name: "Storage used" })
    ).toBeTruthy()
  })

  it("forwards id, testId and style to the root, the style winning", async () => {
    await render(
      <ProgressCircle
        value={25}
        id="storage"
        testId="circle"
        style={{ margin: 4, width: 200 }}
      />
    )
    const root = screen.getByTestId("circle")
    expect(root.props.nativeID).toBe("storage")
    expect(flatten(root)).toMatchObject({ margin: 4, width: 200 })
  })
})
