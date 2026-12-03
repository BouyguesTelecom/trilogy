import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { ProgressBarItem } from "./item/progressBarItem.web"
import { ProgressBarItems } from "./items/progressBarItems.web"
import { ProgressBarLabel } from "./label/progressBarLabel.web"
import { ProgressBarMark } from "./mark/progressBarMark.web"
import { ProgressBarMarks } from "./marks/progressBarMarks.web"
import { ProgressBar } from "./progressBar.web"
import { ProgressBarValue } from "./value/progressBarValue.web"

const bar = () => screen.getByRole("progressbar")
const items = () =>
  Array.from(bar().querySelectorAll<HTMLElement>(".progress-bar-item"))
const colorOf = (item: HTMLElement) =>
  Array.from(item.classList).find((name) => name.includes("--color-"))

describe("ProgressBar web", () => {
  it("renders a progressbar with its value, min and max", () => {
    render(<ProgressBar value={40} />)
    expect(bar()).toHaveAttribute("aria-valuemin", "0")
    expect(bar()).toHaveAttribute("aria-valuemax", "100")
    expect(bar()).toHaveAttribute("aria-valuenow", "40")
  })

  describe("value shorthand", () => {
    it("draws one primary segment", () => {
      render(<ProgressBar value={40} />)
      expect(items()).toHaveLength(1)
      expect(items()[0]).toHaveClass("progress-bar-item--color-primary")
    })

    it("uses the color prop", () => {
      render(<ProgressBar value={40} color="success" />)
      expect(items()[0]).toHaveClass("progress-bar-item--color-success")
    })

    it("sizes the fill from the value, min and max", () => {
      render(<ProgressBar value={25} min={50} max={150} />)
      expect(bar()).toHaveAttribute("aria-valuenow", "75")
      expect(
        bar().querySelector<HTMLElement>(".progress-bar-fill")
      ).toHaveStyle({
        width: "25%",
      })
    })

    it("draws an empty bar without value or items", () => {
      render(<ProgressBar />)
      expect(items()).toHaveLength(0)
      expect(bar()).toHaveAttribute("aria-valuenow", "0")
    })

    it("is inserted before the marks, after the label", () => {
      const { container } = render(
        <ProgressBar value={40}>
          <ProgressBarLabel>Upload</ProgressBarLabel>
          <ProgressBarMarks>
            <ProgressBarMark value={50} />
          </ProgressBarMarks>
        </ProgressBar>
      )
      const order = Array.from(
        (container.firstElementChild as HTMLElement).children
      ).map((child) => child.className)
      expect(order).toEqual([
        "progress-bar-label",
        "progress-bar-track",
        "progress-bar-marks",
      ])
    })
  })

  describe("items", () => {
    it("stacks one segment per item, sized by their value", () => {
      render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={20} />
            <ProgressBarItem value={30} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(items().map((item) => item.style.flexGrow)).toEqual([
        "0.1",
        "0.2",
        "0.3",
      ])
      expect(bar()).toHaveAttribute("aria-valuenow", "60")
      expect(
        bar().querySelector<HTMLElement>(".progress-bar-fill")
      ).toHaveStyle({
        width: "60%",
      })
    })

    it("cycles through the default colors by position", () => {
      render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={10} />
            <ProgressBarItem value={10} />
            <ProgressBarItem value={10} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(items().map(colorOf)).toEqual([
        "progress-bar-item--color-primary",
        "progress-bar-item--color-information",
        "progress-bar-item--color-success",
        "progress-bar-item--color-warning",
      ])
    })

    it("applies the color of each item", () => {
      render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={10} color="error" />
            <ProgressBarItem value={10} color="brand" />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(items().map(colorOf)).toEqual([
        "progress-bar-item--color-error",
        "progress-bar-item--color-brand",
      ])
    })

    it("never fills past max", () => {
      render(
        <ProgressBar>
          <ProgressBarItems>
            <ProgressBarItem value={70} />
            <ProgressBarItem value={70} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(bar()).toHaveAttribute("aria-valuenow", "100")
      expect(items().map((item) => item.style.flexGrow)).toEqual(["0.7", "0.3"])
    })

    it("ignores the value shorthand when there are items", () => {
      render(
        <ProgressBar value={90}>
          <ProgressBarItems>
            <ProgressBarItem value={10} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(items()).toHaveLength(1)
      expect(bar()).toHaveAttribute("aria-valuenow", "10")
    })
  })

  describe("label and value", () => {
    it("names the progressbar with the label", () => {
      render(
        <ProgressBar value={40}>
          <ProgressBarLabel>Upload</ProgressBarLabel>
        </ProgressBar>
      )
      expect(screen.getByRole("progressbar", { name: "Upload" })).toBeTruthy()
    })

    it("uses accessibilityLabel without a label", () => {
      render(<ProgressBar value={40} accessibilityLabel="Storage used" />)
      expect(
        screen.getByRole("progressbar", { name: "Storage used" })
      ).toBeTruthy()
    })

    it("shows the current value of stacked items", () => {
      const { container } = render(
        <ProgressBar>
          <ProgressBarValue />
          <ProgressBarItems>
            <ProgressBarItem value={10} />
            <ProgressBarItem value={20} />
          </ProgressBarItems>
        </ProgressBar>
      )
      expect(container.querySelector(".progress-bar-value")).toHaveTextContent(
        "30"
      )
    })

    it("formats the displayed and spoken value with getValueText", () => {
      const { container } = render(
        <ProgressBar
          value={65}
          getValueText={(current, max) => `${current} of ${max} GB`}
        >
          <ProgressBarValue />
        </ProgressBar>
      )
      expect(container.querySelector(".progress-bar-value")).toHaveTextContent(
        "65 of 100 GB"
      )
      expect(bar()).toHaveAttribute("aria-valuetext", "65 of 100 GB")
    })
  })

  it("renders the other children where they are written", () => {
    render(
      <ProgressBar value={40}>
        <p>Details</p>
      </ProgressBar>
    )
    expect(screen.getByText("Details").nextElementSibling).toBe(bar())
  })

  it("forwards id, testId, className, style and ref", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ProgressBar
        ref={ref}
        value={40}
        id="upload"
        testId="progress"
        className="custom"
        style={{ margin: 4 }}
      />
    )
    const root = screen.getByTestId("progress")
    expect(ref.current).toBe(root)
    expect(root).toHaveAttribute("id", "upload")
    expect(root).toHaveClass("progress-bar", "custom")
    expect(root).toHaveStyle({ margin: "4px" })
  })

  it("hashes the classes when mangled", () => {
    render(
      <TrilogyContextProvider mangled hash="abc">
        <ProgressBar value={40} testId="progress">
          <ProgressBarLabel>Upload</ProgressBarLabel>
        </ProgressBar>
      </TrilogyContextProvider>
    )
    expect(screen.getByTestId("progress")).toHaveClass("progress-bar_abc")
    expect(bar()).toHaveClass("progress-bar-track_abc")
    expect(bar().querySelector(".progress-bar-item_abc")).not.toBeNull()
    expect(screen.getByText("Upload")).toHaveClass("progress-bar-label_abc")
  })

  it("styles every emitted class in the compiled CSS", () => {
    const stylesRoot = resolve(process.cwd(), "../styles")
    const require = createRequire(resolve(stylesRoot, "package.json"))
    const sass = require("sass") as {
      compile: (path: string) => { css: string }
    }
    const css = sass.compile(resolve(stylesRoot, "src/trilogy.scss")).css
    for (const name of [
      "progress-bar",
      "progress-bar-label",
      "progress-bar-value",
      "progress-bar-track",
      "progress-bar-fill",
      "progress-bar-item",
      "progress-bar-item--color-primary",
      "progress-bar-item--color-inverse",
      "progress-bar-marks",
      "progress-bar-mark",
    ]) {
      expect(css).toContain(`.${name} {`)
    }
  })
})
