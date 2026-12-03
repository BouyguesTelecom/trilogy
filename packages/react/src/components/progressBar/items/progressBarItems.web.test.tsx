import { createRef } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProgressBarItem } from "../item/progressBarItem.web"
import { ProgressBar } from "../progressBar.web"
import { ProgressBarItems } from "./progressBarItems.web"

describe("ProgressBarItems web", () => {
  it("is the progressbar of the bar and holds its items", () => {
    render(
      <ProgressBar min={10} max={60}>
        <ProgressBarItems testId="track">
          <ProgressBarItem value={20} />
        </ProgressBarItems>
      </ProgressBar>
    )
    const track = screen.getByRole("progressbar")
    expect(track).toBe(screen.getByTestId("track"))
    expect(track).toHaveClass("progress-bar-track")
    expect(track).toHaveAttribute("aria-valuemin", "10")
    expect(track).toHaveAttribute("aria-valuemax", "60")
    expect(track).toHaveAttribute("aria-valuenow", "30")
    expect(track.querySelectorAll(".progress-bar-item")).toHaveLength(1)
  })

  it("keeps the other children it holds", () => {
    render(
      <ProgressBar>
        <ProgressBarItems>
          <ProgressBarItem value={20} />
          <span>Extra</span>
        </ProgressBarItems>
      </ProgressBar>
    )
    expect(screen.getByText("Extra")).toBeTruthy()
  })

  it("forwards id, className, style and ref", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ProgressBar>
        <ProgressBarItems
          ref={ref}
          id="track-id"
          testId="track"
          className="custom"
          style={{ margin: 4 }}
        >
          <ProgressBarItem value={20} />
        </ProgressBarItems>
      </ProgressBar>
    )
    const track = screen.getByTestId("track")
    expect(ref.current).toBe(track)
    expect(track).toHaveAttribute("id", "track-id")
    expect(track).toHaveClass("progress-bar-track", "custom")
    expect(track).toHaveStyle({ margin: "4px" })
  })

  it("fails outside a ProgressBar", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined)
    expect(() => render(<ProgressBarItems />)).toThrow("inside a ProgressBar")
    error.mockRestore()
  })
})
