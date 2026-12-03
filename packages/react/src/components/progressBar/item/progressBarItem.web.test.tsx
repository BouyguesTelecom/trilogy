import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TextColor } from "../../text/text.types"
import { ProgressBarItems } from "../items/progressBarItems.web"
import { ProgressBar } from "../progressBar.web"
import { ProgressBarItem } from "./progressBarItem.web"

describe("ProgressBarItem web", () => {
  it("fills its share of the bar", () => {
    render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem value={25} testId="item" />
        </ProgressBarItems>
      </ProgressBar>
    )
    const item = screen.getByTestId("item")
    expect(item).toHaveClass(
      "progress-bar-item",
      "progress-bar-item--color-primary"
    )
    expect(item.style.flexGrow).toBe("0.25")
  })

  it.each(Object.values(TextColor))("applies the %s color", (color) => {
    render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem value={25} color={color} testId="item" />
        </ProgressBarItems>
      </ProgressBar>
    )
    expect(screen.getByTestId("item")).toHaveClass(
      `progress-bar-item--color-${color}`
    )
  })

  it("forwards id, className, style and ref, the style winning", () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem
            ref={ref}
            value={25}
            id="item-id"
            testId="item"
            className="custom"
            style={{ opacity: 0.5, flexGrow: 3 }}
          />
        </ProgressBarItems>
      </ProgressBar>
    )
    const item = screen.getByTestId("item")
    expect(ref.current).toBe(item)
    expect(item).toHaveAttribute("id", "item-id")
    expect(item).toHaveClass("custom")
    expect(item).toHaveStyle({ opacity: "0.5" })
    expect(item.style.flexGrow).toBe("3")
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarItem value={25} />)).toThrow(
      "direct child of ProgressBarItems"
    )
    error.mockRestore()
  })
})
