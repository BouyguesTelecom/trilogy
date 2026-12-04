import type { ComponentProps, ReactElement } from "react"
import { render, screen } from "@testing-library/react-native"
import { processColor } from "react-native"

import { theme } from "../../constants/theme"
import { Step } from "./step/step.native"
import { StepStatus } from "./step/step.types"
import { Stepper } from "./stepper.native"
import { StepperLabel } from "./stepperLabel/stepperLabel.native"
import { Steps } from "./steps/steps.native"

const flatten = (node: {
  props: { style?: unknown }
}): Record<string, unknown> =>
  Object.assign({}, ...[node.props.style].flat(Infinity).filter(Boolean))
const items = () => screen.getAllByRole("listitem")
const fills = () => screen.getAllByTestId("step-fill")
const widths = () => fills().map((fill) => flatten(fill).width)
const color = (node: { props: { style?: unknown } }) =>
  processColor(flatten(node).backgroundColor as string)
const light = theme.colors.light

// The mocked animated style only reads the progress again on the next render.
const renderSettled = async (tree: () => ReactElement) => {
  const result = await render(tree())
  await result.rerender(tree())
  return result
}

const renderStepper = (props: Partial<ComponentProps<typeof Stepper>> = {}) =>
  renderSettled(() => (
    <Stepper testId="stepper" {...props}>
      <StepperLabel testId="label" />
      <Steps accessibilityLabel="Checkout">
        <Step>Cart</Step>
        <Step>Delivery</Step>
        <Step>Payment</Step>
        <Step>Confirmation</Step>
      </Steps>
    </Stepper>
  ))

describe("Stepper native", () => {
  describe("structure", () => {
    it("renders a named list with one item per step", async () => {
      await renderStepper()
      expect(screen.getByLabelText("Checkout").props.role).toBe("list")
      expect(items()).toHaveLength(4)
    })

    it("marks the active step as selected", async () => {
      await renderStepper({ value: 3 })
      expect(items().map((s) => s.props.accessibilityState.selected)).toEqual([
        false,
        false,
        true,
        false,
      ])
    })
  })

  describe("StepperLabel", () => {
    it("writes the active step and the number of steps", async () => {
      await renderStepper({ value: 3 })
      expect(screen.getByText("Step 3 of 4")).toBeTruthy()
    })

    it("keeps the step between the first and the last one", async () => {
      await renderStepper({ value: 9 })
      expect(screen.getByText("Step 4 of 4")).toBeTruthy()
    })

    it("builds the text with getLabelText", async () => {
      await render(
        <Stepper value={2}>
          <StepperLabel
            getLabelText={(step, count) => `Étape ${step} sur ${count}`}
          />
          <Steps>
            <Step />
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByText("Étape 2 sur 2")).toBeTruthy()
    })

    it("renders nothing when there are no steps", async () => {
      await render(
        <Stepper>
          <StepperLabel testId="label" />
        </Stepper>
      )
      expect(screen.queryByTestId("label")).toBeNull()
    })

    it("forwards id, testId and style", async () => {
      await render(
        <Stepper>
          <StepperLabel id="label-id" testId="label" style={{ width: 90 }} />
          <Steps>
            <Step />
          </Steps>
        </Stepper>
      )
      expect(screen.getByTestId("label").props.nativeID).toBe("label-id")
      expect(flatten(screen.getByTestId("label"))).toMatchObject({ width: 90 })
    })
  })

  describe("reached steps", () => {
    it("fills the active step and the steps before it", async () => {
      await renderStepper({ value: 3 })
      expect(widths()).toEqual(["100%", "100%", "100%", "0%"])
      expect(color(fills()[0])).toBe(processColor(light.backgroundSecondary))
    })

    it("fills only the first step by default", async () => {
      await renderStepper()
      expect(widths()).toEqual(["100%", "0%", "0%", "0%"])
    })

    it("keeps a grey track behind the fill", async () => {
      await renderStepper()
      expect(color(items()[1])).toBe(processColor(light.borderPrimary))
    })

    it("empties the steps that are no longer reached", async () => {
      const tree = (value: number) => (
        <Stepper value={value}>
          <Steps>
            <Step />
            <Step />
            <Step />
          </Steps>
        </Stepper>
      )
      const { rerender } = await render(tree(3))
      await rerender(tree(3))
      expect(widths()).toEqual(["100%", "100%", "100%"])
      await rerender(tree(1))
      await rerender(tree(1))
      expect(widths()).toEqual(["100%", "0%", "0%"])
    })

    it("animates only the active step when it is mounted", async () => {
      const tree = () => (
        <Stepper value={2}>
          <Steps>
            <Step />
            <Step />
            <Step />
          </Steps>
        </Stepper>
      )
      const { rerender } = await render(tree())
      expect(widths()).toEqual(["100%", "0%", "0%"])
      await rerender(tree())
      expect(widths()).toEqual(["100%", "100%", "0%"])
    })
  })

  describe("status", () => {
    it.each([
      [StepStatus.information, light.backgroundInformation],
      [StepStatus.warning, light.backgroundWarning],
      [StepStatus.success, light.backgroundSuccess],
      [StepStatus.error, light.backgroundError],
    ])("colors a step with the %s status", async (status, expected) => {
      await renderSettled(() => (
        <Stepper value={1}>
          <Steps>
            <Step status={status} testId="step" />
          </Steps>
        </Stepper>
      ))
      const fill = screen.getByTestId("step-fill")
      expect(color(fill)).toBe(processColor(expected))
      expect(flatten(fill).width).toBe("100%")
    })

    it("wins over the position of the step", async () => {
      await renderSettled(() => (
        <Stepper value={1}>
          <Steps>
            <Step />
            <Step status="error" testId="step" />
          </Steps>
        </Stepper>
      ))
      const fill = screen.getAllByTestId("step-fill")[1]
      expect(color(fill)).toBe(processColor(light.backgroundError))
      expect(flatten(fill).width).toBe("100%")
    })
  })

  describe("step label", () => {
    it("shows the children of the active step only, styled as the label", async () => {
      await renderStepper({ value: 2 })
      expect(screen.getByText("Delivery")).toBeTruthy()
      expect(screen.queryByText("Cart")).toBeNull()
      expect(flatten(screen.getByText("Delivery"))).toMatchObject({
        fontWeight: String(theme.fonts.fontWeightBold),
      })
    })

    it("shows nothing when the active step has no children", async () => {
      await render(
        <Stepper>
          <Steps>
            <Step />
            <Step>Next</Step>
          </Steps>
        </Stepper>
      )
      expect(screen.queryByText("Next")).toBeNull()
    })
  })

  describe("accessible names", () => {
    it("names each step by its position and status", async () => {
      await render(
        <Stepper>
          <Steps>
            <Step />
            <Step status="error" />
          </Steps>
        </Stepper>
      )
      expect(items().map((s) => s.props.accessibilityLabel)).toEqual([
        "Step 1 of 2",
        "Step 2 of 2, error",
      ])
    })

    it("builds the names with stepLabel and lets a step set its own", async () => {
      await render(
        <Stepper stepLabel={(step, count) => `Étape ${step} sur ${count}`}>
          <Steps>
            <Step />
            <Step accessibilityLabel="Done" />
          </Steps>
        </Stepper>
      )
      expect(items().map((s) => s.props.accessibilityLabel)).toEqual([
        "Étape 1 sur 2",
        "Done",
      ])
    })
  })

  it("forwards id, testId and style", async () => {
    await render(
      <Stepper id="stepper-id" testId="stepper" style={{ width: 240 }}>
        <Steps id="steps-id" testId="steps" style={{ width: 200 }}>
          <Step id="step-id" testId="step" style={{ width: 60 }} />
        </Steps>
      </Stepper>
    )
    expect(screen.getByTestId("stepper").props.nativeID).toBe("stepper-id")
    expect(flatten(screen.getByTestId("stepper"))).toMatchObject({ width: 240 })
    expect(screen.getByTestId("steps").props.nativeID).toBe("steps-id")
    expect(flatten(screen.getByTestId("steps"))).toMatchObject({ width: 200 })
    expect(screen.getByTestId("step").props.nativeID).toBe("step-id")
    expect(flatten(screen.getByTestId("step"))).toMatchObject({ width: 60 })
  })

  it.each([
    ["a step", () => <Step />],
    ["the steps", () => <Steps />],
    ["the label", () => <StepperLabel />],
  ])("throws when %s is outside a stepper", async (_, element) => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {})
    await expect(render(element())).rejects.toThrow(
      "Step must be inside a Stepper"
    )
    error.mockRestore()
  })
})
