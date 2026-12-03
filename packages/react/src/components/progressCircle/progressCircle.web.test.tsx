import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { TextColor } from "../text/text.types"
import { ProgressCircleContent } from "./content/progressCircleContent.web"
import { ProgressCircleItem } from "./item/progressCircleItem.web"
import { ProgressCircleItems } from "./items/progressCircleItems.web"
import { ProgressCircleLabel } from "./label/progressCircleLabel.web"
import { ProgressCircleSize } from "./progressCircle.types"
import { ProgressCircle } from "./progressCircle.web"
import { ProgressCircleValue } from "./value/progressCircleValue.web"

const ring = () => screen.getByRole("progressbar")
const arcs = () =>
  Array.from(ring().querySelectorAll<SVGCircleElement>(".progress-circle-item"))
const circumference = (diameter: number, stroke: number) =>
  2 * Math.PI * ((diameter - stroke) / 2)
const colorOf = (item: Element) =>
  Array.from(item.classList).find((name) => name.includes("--color-"))

describe("ProgressCircle web", () => {
  it("renders a progressbar with its value, min and max", () => {
    render(<ProgressCircle value={40} />)
    expect(ring().tagName.toLowerCase()).toBe("svg")
    expect(ring()).toHaveAttribute("aria-valuemin", "0")
    expect(ring()).toHaveAttribute("aria-valuemax", "100")
    expect(ring()).toHaveAttribute("aria-valuenow", "40")
  })

  describe("size", () => {
    it("defaults to the default size", () => {
      render(<ProgressCircle value={40} testId="circle" />)
      expect(screen.getByTestId("circle")).toHaveClass(
        "progress-circle--size-default"
      )
      expect(screen.getByTestId("circle")).toHaveStyle({
        width: "120px",
        height: "120px",
      })
    })

    it.each([
      [ProgressCircleSize.small, 80, 4],
      [ProgressCircleSize.default, 120, 8],
      [ProgressCircleSize.large, 160, 8],
    ])("draws the %s ring at %spx", (size, diameter, stroke) => {
      render(<ProgressCircle value={25} size={size} testId="circle" />)
      expect(screen.getByTestId("circle")).toHaveClass(
        `progress-circle--size-${size}`
      )
      expect(screen.getByTestId("circle")).toHaveStyle({
        width: `${diameter}px`,
        height: `${diameter}px`,
      })
      expect(ring()).toHaveAttribute("width", String(diameter))
      expect(ring()).toHaveAttribute("viewBox", `0 0 ${diameter} ${diameter}`)
      const track = ring().querySelector(".progress-circle-track")
      expect(track).toHaveAttribute("stroke-width", String(stroke))
      expect(track).toHaveAttribute("r", String((diameter - stroke) / 2))
    })
  })

  describe("value shorthand", () => {
    it("draws one primary arc sized by the value", () => {
      render(<ProgressCircle value={25} max={50} />)
      expect(arcs()).toHaveLength(1)
      expect(arcs()[0]).toHaveClass("progress-circle-item--color-primary")
      const c = circumference(120, 8)
      expect(
        Number(arcs()[0].getAttribute("stroke-dasharray")?.split(" ")[0])
      ).toBeCloseTo(c / 2, 6)
      expect(Number(arcs()[0].getAttribute("stroke-dashoffset"))).toBeCloseTo(
        0,
        6
      )
    })

    it("uses the color prop", () => {
      render(<ProgressCircle value={40} color="success" />)
      expect(arcs()[0]).toHaveClass("progress-circle-item--color-success")
    })

    it("measures the value from min", () => {
      render(<ProgressCircle value={25} min={50} max={150} />)
      expect(ring()).toHaveAttribute("aria-valuenow", "75")
    })

    it("draws an empty ring without value or items", () => {
      render(<ProgressCircle />)
      expect(arcs()).toHaveLength(0)
      expect(ring()).toHaveAttribute("aria-valuenow", "0")
    })
  })

  describe("items", () => {
    it("stacks one arc per item, each starting where the previous ends", () => {
      render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} />
            <ProgressCircleItem value={20} />
            <ProgressCircleItem value={30} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      const c = circumference(120, 8)
      expect(
        arcs().map((arc) =>
          Number(arc.getAttribute("stroke-dasharray")?.split(" ")[0])
        )
      ).toEqual([
        expect.closeTo(c * 0.1, 6),
        expect.closeTo(c * 0.2, 6),
        expect.closeTo(c * 0.3, 6),
      ])
      expect(
        arcs().map((arc) => Number(arc.getAttribute("stroke-dashoffset")))
      ).toEqual([
        expect.closeTo(0, 6),
        expect.closeTo(-c * 0.1, 6),
        expect.closeTo(-c * 0.3, 6),
      ])
      expect(ring()).toHaveAttribute("aria-valuenow", "60")
    })

    it("starts at the top of the ring, going clockwise", () => {
      render(<ProgressCircle value={25} />)
      expect(ring().querySelector("g")).toHaveAttribute(
        "transform",
        "rotate(-90 60 60)"
      )
    })

    it("cycles through the default colors by position", () => {
      render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} />
            <ProgressCircleItem value={10} />
            <ProgressCircleItem value={10} />
            <ProgressCircleItem value={10} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(arcs().map(colorOf)).toEqual([
        "progress-circle-item--color-primary",
        "progress-circle-item--color-information",
        "progress-circle-item--color-success",
        "progress-circle-item--color-warning",
      ])
    })

    it.each(Object.values(TextColor))(
      "applies the %s color of an item",
      (color) => {
        render(
          <ProgressCircle>
            <ProgressCircleItems>
              <ProgressCircleItem value={10} color={color} />
            </ProgressCircleItems>
          </ProgressCircle>
        )
        expect(arcs()[0]).toHaveClass(`progress-circle-item--color-${color}`)
      }
    )

    it("never fills past max", () => {
      render(
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={70} />
            <ProgressCircleItem value={70} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(ring()).toHaveAttribute("aria-valuenow", "100")
    })

    it("ignores the value shorthand when there are items", () => {
      render(
        <ProgressCircle value={90}>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} />
          </ProgressCircleItems>
        </ProgressCircle>
      )
      expect(arcs()).toHaveLength(1)
      expect(ring()).toHaveAttribute("aria-valuenow", "10")
    })
  })

  describe("content", () => {
    it("shows the value and the label in the center, hidden from assistive technologies", () => {
      const { container } = render(
        <ProgressCircle
          value={25}
          max={50}
          getValueText={(value) => `${value} Go`}
        >
          <ProgressCircleContent testId="content">
            <ProgressCircleValue />
            <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
          </ProgressCircleContent>
        </ProgressCircle>
      )
      expect(screen.getByTestId("content")).toHaveAttribute(
        "aria-hidden",
        "true"
      )
      expect(
        container.querySelector(".progress-circle-value")
      ).toHaveTextContent("25 Go")
      expect(
        container.querySelector(".progress-circle-label")
      ).toHaveTextContent("/50 Go")
      expect(ring()).toHaveAttribute("aria-valuetext", "25 Go")
    })

    it("draws the ring before the content wherever it is written", () => {
      const { container } = render(
        <ProgressCircle value={25}>
          <ProgressCircleContent />
        </ProgressCircle>
      )
      const order = Array.from(
        (container.firstElementChild as HTMLElement).children
      ).map((child) => child.getAttribute("class"))
      expect(order).toEqual(["progress-circle-ring", "progress-circle-content"])
    })
  })

  it("names the circle with accessibilityLabel", () => {
    render(<ProgressCircle value={25} accessibilityLabel="Storage used" />)
    expect(
      screen.getByRole("progressbar", { name: "Storage used" })
    ).toBeTruthy()
  })

  it("forwards id, testId, className, style and ref, the style winning", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ProgressCircle
        ref={ref}
        value={25}
        id="storage"
        testId="circle"
        className="custom"
        style={{ margin: 4, width: 200 }}
      />
    )
    const root = screen.getByTestId("circle")
    expect(ref.current).toBe(root)
    expect(root).toHaveAttribute("id", "storage")
    expect(root).toHaveClass("progress-circle", "custom")
    expect(root).toHaveStyle({ margin: "4px", width: "200px" })
  })

  it("hashes the classes when mangled", () => {
    render(
      <TrilogyContextProvider mangled hash="abc">
        <ProgressCircle value={25} testId="circle">
          <ProgressCircleContent>
            <ProgressCircleValue />
          </ProgressCircleContent>
        </ProgressCircle>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("circle")).toHaveClass(
      "progress-circle_abc",
      "progress-circle--size-default_abc"
    )
    expect(ring()).toHaveClass("progress-circle-ring_abc")
    expect(ring().querySelector(".progress-circle-item_abc")).not.toBeNull()
    expect(screen.getByText("25")).toHaveClass("progress-circle-value_abc")
  })

  it("styles every emitted class in the compiled CSS", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    for (const name of [
      "progress-circle",
      "progress-circle--size-small",
      "progress-circle--size-large",
      "progress-circle-ring",
      "progress-circle-track",
      "progress-circle-item--color-primary",
      "progress-circle-item--color-inverse",
      "progress-circle-content",
      "progress-circle-value",
      "progress-circle-label",
    ]) {
      expect(css).toContain(`.${name} {`)
    }
  })
})
