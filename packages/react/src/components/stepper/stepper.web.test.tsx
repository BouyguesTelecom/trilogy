import { createRef, type ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepStatus } from "./step/step.types"
import { Step } from "./step/step.web"
import { Stepper } from "./stepper.web"

const items = () => screen.getAllByRole("listitem")

const renderStepper = (props: Partial<ComponentProps<typeof Stepper>> = {}) =>
  render(
    <Stepper testId="stepper" accessibilityLabel="Checkout" {...props}>
      <Step>Cart</Step>
      <Step>Delivery</Step>
      <Step>Payment</Step>
      <Step>Confirmation</Step>
    </Stepper>
  )

describe("Stepper web", () => {
  describe("structure", () => {
    it("renders a named list with one item per step", () => {
      renderStepper()
      expect(screen.getByRole("list", { name: "Checkout" })).toBeInTheDocument()
      expect(items()).toHaveLength(4)
      expect(items()[0]).toHaveClass("step")
    })

    it("marks the active step as the current one", () => {
      renderStepper({ value: 3 })
      expect(items().map((s) => s.getAttribute("aria-current"))).toEqual([
        null,
        null,
        "step",
        null,
      ])
    })

    it("starts on the first step by default", () => {
      renderStepper()
      expect(items()[0]).toHaveAttribute("aria-current", "step")
    })
  })

  describe("counter", () => {
    it("shows and translates the active position", () => {
      renderStepper({
        value: 3,
        getLabelText: (step, count) => `Étape ${step} sur ${count}`,
      })
      expect(screen.getByText("Étape 3 sur 4")).toHaveClass("stepper-label")
    })

    it("clamps the counter and hides it when there are no steps", () => {
      const { unmount } = renderStepper({ value: 9 })
      expect(screen.getByText("Step 4 of 4")).toBeInTheDocument()
      unmount()
      const empty = render(<Stepper />)
      expect(empty.container.querySelector(".stepper-label")).toBeNull()
    })

    it("updates when the value changes", () => {
      const { rerender } = render(
        <Stepper value={1}>
          <Step>Cart</Step>
          <Step>Delivery</Step>
        </Stepper>
      )
      rerender(
        <Stepper value={2}>
          <Step>Cart</Step>
          <Step>Delivery</Step>
        </Stepper>
      )
      expect(screen.getByText("Step 2 of 2")).toBeInTheDocument()
      expect(screen.getByText("Delivery")).toBeInTheDocument()
    })
  })

  describe("reached steps", () => {
    it("fills the active step and the steps before it", () => {
      renderStepper({ value: 3 })
      expect(items().map((s) => s.classList.contains("step--reached"))).toEqual(
        [true, true, true, false]
      )
    })

    it("fills every step when the value goes past the last step", () => {
      renderStepper({ value: 9 })
      expect(items().every((s) => s.classList.contains("step--reached"))).toBe(
        true
      )
      expect(items().some((s) => s.hasAttribute("aria-current"))).toBe(false)
    })

    it("fills no step when the value is 0", () => {
      renderStepper({ value: 0 })
      expect(items().some((s) => s.classList.contains("step--reached"))).toBe(
        false
      )
    })
  })

  describe("status", () => {
    it.each([
      StepStatus.information,
      StepStatus.warning,
      StepStatus.success,
      StepStatus.error,
    ])("colors a step with the %s status", (status) => {
      render(
        <Stepper value={1}>
          <Step status={status} testId="step" />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveClass(`step--status-${status}`)
    })

    it("accepts the status as a string", () => {
      render(
        <Stepper>
          <Step status="error" testId="step" />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveClass("step--status-error")
    })

    it("applies to a step that is not reached yet", () => {
      render(
        <Stepper value={1}>
          <Step />
          <Step status="warning" testId="step" />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveClass("step--status-warning")
      expect(screen.getByTestId("step")).not.toHaveClass("step--reached")
    })

    it("has no status class by default", () => {
      renderStepper()
      expect(items()[0].className).not.toMatch(/step--status/)
    })
  })

  describe("step label", () => {
    it("shows the children of the active step above the bars", () => {
      renderStepper({ value: 2 })
      const steps = screen.getByRole("list", {
        name: "Checkout",
      }).parentElement!
      expect(screen.getByText("Delivery")).toBeInTheDocument()
      expect(screen.queryByText("Cart")).not.toBeInTheDocument()
      expect(steps.firstElementChild).toHaveClass("steps-label")
      expect(steps.lastElementChild?.tagName.toLowerCase()).toBe("ol")
    })

    it("follows the active step", () => {
      renderStepper({ value: 4 })
      expect(screen.getByText("Confirmation")).toBeInTheDocument()
      expect(screen.queryByText("Delivery")).not.toBeInTheDocument()
    })

    it("accepts elements as the label", () => {
      render(
        <Stepper>
          <Step>
            <strong>Cart</strong>
          </Step>
        </Stepper>
      )
      expect(screen.getByText("Cart").tagName.toLowerCase()).toBe("strong")
    })

    it("shows nothing when the active step has no children", () => {
      render(
        <Stepper>
          <Step />
          <Step>Next</Step>
        </Stepper>
      )
      expect(
        screen.getByRole("list").parentElement?.querySelector(".steps-label")
      ).toBeNull()
    })

    it("does not render the children inside the step", () => {
      renderStepper({ value: 1 })
      for (const step of items()) expect(step).toBeEmptyDOMElement()
    })
  })

  describe("accessible names", () => {
    it("names each step by its position", () => {
      renderStepper()
      expect(items().map((s) => s.getAttribute("aria-label"))).toEqual([
        "Step 1 of 4",
        "Step 2 of 4",
        "Step 3 of 4",
        "Step 4 of 4",
      ])
    })

    it("adds the status to the name, so it is not only a color", () => {
      render(
        <Stepper>
          <Step />
          <Step status="error" testId="step" />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveAttribute(
        "aria-label",
        "Step 2 of 2, error"
      )
    })

    it("builds the names with stepLabel", () => {
      const stepLabel = vi.fn(
        (step: number, count: number) => `Étape ${step} sur ${count}`
      )
      renderStepper({ stepLabel })
      expect(items()[1]).toHaveAttribute("aria-label", "Étape 2 sur 4")
      expect(stepLabel).toHaveBeenCalledWith(1, 4, undefined)
    })

    it("lets a step set its own name", () => {
      render(
        <Stepper>
          <Step accessibilityLabel="Done" testId="step" />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveAttribute("aria-label", "Done")
    })
  })

  describe("forwarded props", () => {
    it("forwards id, className, ref, testId and style of the stepper", () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Stepper
          ref={ref}
          id="stepper-id"
          className="custom"
          testId="stepper"
          style={{ width: 300 }}
        >
          <Step />
        </Stepper>
      )
      expect(screen.getByTestId("stepper")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "stepper-id")
      expect(ref.current).toHaveClass("stepper", "custom")
      expect(ref.current).toHaveStyle({ width: "300px" })
    })

    it("forwards id, className, ref, testId and style of a step", () => {
      const ref = createRef<HTMLLIElement>()
      render(
        <Stepper>
          <Step
            ref={ref}
            id="step-id"
            className="custom"
            testId="step"
            style={{ width: 80 }}
          />
        </Stepper>
      )
      expect(screen.getByTestId("step")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "step-id")
      expect(ref.current).toHaveClass("step", "custom")
      expect(ref.current).toHaveStyle({ width: "80px" })
    })
  })

  it("throws when a step is outside a stepper", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<Step />)).toThrow("Step must be inside a Stepper")
    error.mockRestore()
  })
})
