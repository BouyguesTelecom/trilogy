import { createRef, type ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StepStatus } from "./step/step.types"
import { Step } from "./step/step.web"
import { Stepper } from "./stepper.web"
import { StepperLabel } from "./stepperLabel/stepperLabel.web"
import { Steps } from "./steps/steps.web"

const items = () => screen.getAllByRole("listitem")

const renderStepper = (props: Partial<ComponentProps<typeof Stepper>> = {}) =>
  render(
    <Stepper testId="stepper" {...props}>
      <StepperLabel testId="label" />
      <Steps accessibilityLabel="Checkout" testId="steps">
        <Step>Cart</Step>
        <Step>Delivery</Step>
        <Step>Payment</Step>
        <Step>Confirmation</Step>
      </Steps>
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

    it("puts the label, then the steps", () => {
      renderStepper()
      const stepper = screen.getByTestId("stepper")
      expect(stepper.children[0]).toBe(screen.getByTestId("label"))
      expect(stepper.children[1]).toBe(screen.getByTestId("steps"))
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

  describe("StepperLabel", () => {
    it("writes the active step and the number of steps", () => {
      renderStepper({ value: 3 })
      expect(screen.getByTestId("label")).toHaveTextContent("Step 3 of 4")
      expect(screen.getByTestId("label")).toHaveClass("stepper-label")
    })

    it("writes the first step by default", () => {
      renderStepper()
      expect(screen.getByTestId("label")).toHaveTextContent("Step 1 of 4")
    })

    it("keeps the step between the first and the last one", () => {
      const { unmount } = renderStepper({ value: 9 })
      expect(screen.getByTestId("label")).toHaveTextContent("Step 4 of 4")
      unmount()
      renderStepper({ value: 0 })
      expect(screen.getByTestId("label")).toHaveTextContent("Step 1 of 4")
    })

    it("builds the text with getLabelText", () => {
      render(
        <Stepper value={2}>
          <StepperLabel
            testId="label"
            getLabelText={(step, count) => `Étape ${step} sur ${count}`}
          />
          <Steps>
            <Step />
            <Step />
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("label")).toHaveTextContent("Étape 2 sur 3")
    })

    it("renders nothing when there are no steps", () => {
      render(
        <Stepper>
          <StepperLabel testId="label" />
        </Stepper>
      )
      expect(screen.queryByTestId("label")).not.toBeInTheDocument()
    })

    it("forwards id, className, ref, testId and style", () => {
      const ref = createRef<HTMLSpanElement>()
      render(
        <Stepper>
          <StepperLabel
            ref={ref}
            id="label-id"
            className="custom"
            testId="label"
            style={{ width: 90 }}
          />
          <Steps>
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("label")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "label-id")
      expect(ref.current).toHaveClass("stepper-label", "custom")
      expect(ref.current).toHaveStyle({ width: "90px" })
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
          <Steps>
            <Step status={status} testId="step" />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveClass(`step--status-${status}`)
    })

    it("accepts the status as a string", () => {
      render(
        <Stepper>
          <Steps>
            <Step status="error" testId="step" />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("step")).toHaveClass("step--status-error")
    })

    it("applies to a step that is not reached yet", () => {
      render(
        <Stepper value={1}>
          <Steps>
            <Step />
            <Step status="warning" testId="step" />
          </Steps>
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
      const steps = screen.getByTestId("steps")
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
          <Steps testId="steps">
            <Step>
              <strong>Cart</strong>
            </Step>
          </Steps>
        </Stepper>
      )
      expect(screen.getByText("Cart").tagName.toLowerCase()).toBe("strong")
    })

    it("shows nothing when the active step has no children", () => {
      render(
        <Stepper>
          <Steps testId="steps">
            <Step />
            <Step>Next</Step>
          </Steps>
        </Stepper>
      )
      expect(
        screen.getByTestId("steps").querySelector(".steps-label")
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
          <Steps>
            <Step />
            <Step status="error" testId="step" />
          </Steps>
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
          <Steps>
            <Step accessibilityLabel="Done" testId="step" />
          </Steps>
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
          <Steps>
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("stepper")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "stepper-id")
      expect(ref.current).toHaveClass("stepper", "custom")
      expect(ref.current).toHaveStyle({ width: "300px" })
    })

    it("forwards id, className, ref, testId and style of the steps", () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Stepper>
          <Steps
            ref={ref}
            id="steps-id"
            className="custom"
            testId="steps"
            style={{ width: 200 }}
          >
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("steps")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "steps-id")
      expect(ref.current).toHaveClass("steps", "custom")
      expect(ref.current).toHaveStyle({ width: "200px" })
    })

    it("forwards id, className, ref, testId and style of a step", () => {
      const ref = createRef<HTMLLIElement>()
      render(
        <Stepper>
          <Steps>
            <Step
              ref={ref}
              id="step-id"
              className="custom"
              testId="step"
              style={{ width: 80 }}
            />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("step")).toBe(ref.current)
      expect(ref.current).toHaveAttribute("id", "step-id")
      expect(ref.current).toHaveClass("step", "custom")
      expect(ref.current).toHaveStyle({ width: "80px" })
    })
  })

  it.each([
    ["a step", () => <Step />],
    ["the steps", () => <Steps />],
    ["the label", () => <StepperLabel />],
  ])("throws when %s is outside a stepper", (_, element) => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(element())).toThrow("Step must be inside a Stepper")
    error.mockRestore()
  })
})
