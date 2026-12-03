import { createRef } from "react"
import { fireEvent, render, screen } from "@testing-library/react"
import { beforeAll, describe, expect, it, vi } from "vitest"

import { TrilogyContextProvider } from "../../contexts/trilogyContext.web"
import { Slider } from "./slider.web"

beforeAll(() => {
  if (typeof window.PointerEvent === "undefined") {
    class PointerEventPolyfill extends MouseEvent {
      pointerId: number
      pointerType: string
      constructor(type: string, init: PointerEventInit = {}) {
        super(type, init)
        this.pointerId = init.pointerId ?? 1
        this.pointerType = init.pointerType ?? "mouse"
      }
    }
    window.PointerEvent = PointerEventPolyfill as unknown as typeof PointerEvent
  }
})

// jsdom has no layout: the control is 124px wide and the thumb falls back to 24px, so a pointer at x maps to (x - 12) %.
const mockLayout = (control: HTMLElement) =>
  vi.spyOn(control, "getBoundingClientRect").mockReturnValue({
    left: 0,
    right: 124,
    top: 0,
    bottom: 24,
    width: 124,
    height: 24,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  })
const getControl = (container: HTMLElement) =>
  container.querySelector<HTMLElement>(".slider-control")!
const press = (control: HTMLElement, clientX: number) =>
  fireEvent.pointerDown(control, {
    clientX,
    pointerId: 1,
    pointerType: "mouse",
    button: 0,
  })

describe("Slider web", () => {
  it("renders a labelled group with one thumb at the default value", () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Slider
        ref={ref}
        defaultValue={[33]}
        label="Volume"
        id="volume"
        testId="volume"
        className="extra"
        style={{ opacity: 0.5 }}
      />
    )
    const group = screen.getByRole("group", { name: "Volume" })
    expect(ref.current).toBe(group)
    expect(group).toHaveAttribute("id", "volume")
    expect(group).toHaveClass("slider", "extra")
    expect(group).toHaveStyle({ opacity: "0.5" })
    const thumb = screen.getByRole("slider", { name: "Volume" })
    expect(thumb).toHaveAttribute("aria-valuenow", "33")
    expect(thumb).toHaveAttribute("aria-valuemin", "0")
    expect(thumb).toHaveAttribute("aria-valuemax", "100")
    expect(thumb).toHaveAttribute("aria-orientation", "horizontal")
    expect(thumb).toHaveAttribute("tabindex", "0")
  })

  it("starts at the minimum without a default value and names the group with accessibilityLabel", () => {
    render(<Slider min={10} max={50} accessibilityLabel="Quantity" />)
    expect(screen.getByRole("group", { name: "Quantity" })).toBeInTheDocument()
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "10")
  })

  it("renders one thumb per value with bounds that follow the neighbours", () => {
    render(<Slider defaultValue={[10, 50, 90]} label="Levels" />)
    const thumbs = screen.getAllByRole("slider")
    expect(thumbs).toHaveLength(3)
    expect(thumbs.map((thumb) => thumb.getAttribute("aria-label"))).toEqual([
      "Levels 1",
      "Levels 2",
      "Levels 3",
    ])
    expect(thumbs[1]).toHaveAttribute("aria-valuemin", "10")
    expect(thumbs[1]).toHaveAttribute("aria-valuemax", "90")
    expect(thumbs[0]).toHaveAttribute("aria-valuemin", "0")
    expect(thumbs[2]).toHaveAttribute("aria-valuemax", "100")
  })

  it("uses thumbLabels and getValueText", () => {
    render(
      <Slider
        defaultValue={[20, 80]}
        label="Price"
        thumbLabels={["Minimum", "Maximum"]}
        getValueText={(value) => `${value} euros`}
      />
    )
    const minimum = screen.getByRole("slider", { name: "Minimum" })
    expect(minimum).toHaveAttribute("aria-valuetext", "20 euros")
    expect(screen.getByRole("slider", { name: "Maximum" })).toBeInTheDocument()
  })

  it("moves with the keyboard and reports changes and commits", () => {
    const change = vi.fn()
    const commit = vi.fn()
    render(
      <Slider
        defaultValue={[50]}
        label="Volume"
        onValueChange={change}
        onValueCommit={commit}
      />
    )
    const thumb = screen.getByRole("slider")
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(change).toHaveBeenLastCalledWith([51], expect.anything())
    expect(commit).toHaveBeenLastCalledWith([51], expect.anything())
    fireEvent.keyDown(thumb, { key: "ArrowDown" })
    expect(change).toHaveBeenLastCalledWith([50], expect.anything())
    fireEvent.keyDown(thumb, { key: "PageUp" })
    expect(thumb).toHaveAttribute("aria-valuenow", "60")
    fireEvent.keyDown(thumb, { key: "Home" })
    expect(thumb).toHaveAttribute("aria-valuenow", "0")
    fireEvent.keyDown(thumb, { key: "End" })
    expect(thumb).toHaveAttribute("aria-valuenow", "100")
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(thumb).toHaveAttribute("aria-valuenow", "100")
    expect(change).toHaveBeenCalledTimes(5)
    fireEvent.keyDown(thumb, { key: "a" })
    expect(change).toHaveBeenCalledTimes(5)
  })

  it("respects min, max and step", () => {
    render(<Slider defaultValue={[20]} min={10} max={30} step={5} />)
    const thumb = screen.getByRole("slider")
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(thumb).toHaveAttribute("aria-valuenow", "25")
    fireEvent.keyDown(thumb, { key: "End" })
    expect(thumb).toHaveAttribute("aria-valuenow", "30")
    fireEvent.keyDown(thumb, { key: "Home" })
    expect(thumb).toHaveAttribute("aria-valuenow", "10")
  })

  it("keeps thumbs from crossing and spaces them", () => {
    render(
      <Slider defaultValue={[40, 60]} minStepsBetweenThumbs={10} label="R" />
    )
    const [first, second] = screen.getAllByRole("slider")
    fireEvent.keyDown(first, { key: "End" })
    expect(first).toHaveAttribute("aria-valuenow", "50")
    fireEvent.keyDown(second, { key: "Home" })
    expect(second).toHaveAttribute("aria-valuenow", "60")
    expect(second).toHaveAttribute("aria-valuemin", "60")
  })

  it("drags the closest thumb with the pointer and commits on release", () => {
    const change = vi.fn()
    const commit = vi.fn()
    const { container } = render(
      <Slider
        defaultValue={[20, 80]}
        label="Range"
        onValueChange={change}
        onValueCommit={commit}
      />
    )
    const control = getControl(container)
    mockLayout(control)
    press(control, 12 + 30)
    expect(change).toHaveBeenLastCalledWith([30, 80], expect.anything())
    fireEvent.pointerMove(control, { clientX: 12 + 45, pointerId: 1 })
    expect(change).toHaveBeenLastCalledWith([45, 80], expect.anything())
    fireEvent.pointerMove(control, { clientX: 12 + 95, pointerId: 1 })
    expect(change).toHaveBeenLastCalledWith([80, 80], expect.anything())
    expect(commit).not.toHaveBeenCalled()
    fireEvent.pointerUp(control, { pointerId: 1 })
    expect(commit).toHaveBeenCalledTimes(1)
    expect(commit).toHaveBeenCalledWith([80, 80], expect.anything())
    fireEvent.pointerMove(control, { clientX: 12, pointerId: 1 })
    expect(change).toHaveBeenCalledTimes(3)
  })

  it("moves the second thumb when pressing nearer to it and focuses it", () => {
    const { container } = render(
      <Slider defaultValue={[20, 80]} label="Range" />
    )
    const control = getControl(container)
    mockLayout(control)
    press(control, 12 + 70)
    const [first, second] = screen.getAllByRole("slider")
    expect(first).toHaveAttribute("aria-valuenow", "20")
    expect(second).toHaveAttribute("aria-valuenow", "70")
    expect(second).toHaveFocus()
  })

  it("ignores pointer and keyboard when disabled", () => {
    const change = vi.fn()
    const { container } = render(
      <Slider
        defaultValue={[50]}
        label="Budget"
        disabled
        onValueChange={change}
      />
    )
    const control = getControl(container)
    mockLayout(control)
    press(control, 100)
    const thumb = screen.getByRole("slider")
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(change).not.toHaveBeenCalled()
    expect(thumb).toHaveAttribute("aria-disabled", "true")
    expect(thumb).toHaveAttribute("tabindex", "-1")
    expect(screen.getByRole("group")).toHaveAttribute("aria-disabled", "true")
  })

  it("stays on the controlled value until it changes", () => {
    const change = vi.fn()
    const { rerender } = render(
      <Slider value={[30]} label="Volume" onValueChange={change} />
    )
    const thumb = screen.getByRole("slider")
    fireEvent.keyDown(thumb, { key: "ArrowRight" })
    expect(change).toHaveBeenCalledWith([31], expect.anything())
    expect(thumb).toHaveAttribute("aria-valuenow", "30")
    rerender(<Slider value={[31]} label="Volume" onValueChange={change} />)
    expect(thumb).toHaveAttribute("aria-valuenow", "31")
  })

  it("normalizes unordered and out-of-range values", () => {
    render(<Slider defaultValue={[90, 10, 500]} label="Sorted" />)
    expect(
      screen.getAllByRole("slider").map((t) => t.getAttribute("aria-valuenow"))
    ).toEqual(["10", "90", "100"])
  })

  it("renders marks, aligned on the track, and speaks the mark label", () => {
    const { container } = render(
      <Slider
        defaultValue={[37]}
        label="Temperature"
        marks={[
          { value: 0, label: "0°C" },
          { value: 37, label: "37°C" },
          { value: 100 },
        ]}
      />
    )
    const marks = container.querySelectorAll<HTMLElement>(".slider-mark")
    expect(Array.from(marks).map((mark) => mark.textContent)).toEqual([
      "0°C",
      "37°C",
      "100",
    ])
    expect(marks[0]).toHaveStyle({ left: "0%", transform: "translateX(-0%)" })
    expect(marks[2]).toHaveStyle({
      left: "100%",
      transform: "translateX(-100%)",
    })
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuetext", "37°C")
    expect(container.querySelector(".slider-marks")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("focuses the first thumb when the label is clicked", () => {
    render(<Slider defaultValue={[50]} label="Budget" />)
    fireEvent.click(screen.getByText("Budget"))
    expect(screen.getByRole("slider")).toHaveFocus()
  })

  it("renders one hidden input per thumb with the name", () => {
    const { container } = render(
      <Slider defaultValue={[20, 80]} label="Price" name="price" />
    )
    const inputs = container.querySelectorAll<HTMLInputElement>(
      'input[type="hidden"][name="price"]'
    )
    expect(Array.from(inputs).map((input) => input.value)).toEqual(["20", "80"])
  })

  it("applies the small size modifier", () => {
    render(<Slider defaultValue={[10]} size="small" label="Thin" />)
    expect(screen.getByRole("group")).toHaveClass("slider", "slider--small")
  })

  it("hashes structural classes", () => {
    const { container } = render(
      <TrilogyContextProvider mangled hash="test">
        <Slider
          defaultValue={[10]}
          size="small"
          label="Hashed"
          marks={[{ value: 0 }]}
        />
      </TrilogyContextProvider>
    )
    expect(screen.getByRole("group")).toHaveClass(
      "slider_test",
      "slider--small_test"
    )
    for (const name of [
      "slider-label",
      "slider-control",
      "slider-track",
      "slider-range",
      "slider-thumb",
      "slider-marks",
      "slider-mark",
    ]) {
      expect(container.querySelector(`.${name}_test`)).not.toBeNull()
    }
  })
})
