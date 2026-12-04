import type { ComponentProps, ReactElement } from "react"
import { render, screen } from "@testing-library/react-native"
import { processColor } from "react-native"

import { theme } from "../../constants/theme"
import { Step } from "./step/step.native"
import { StepStatus } from "./step/step.types"
import { Stepper } from "./stepper.native"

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
    <Stepper testId="stepper" {...props} accessibilityLabel="Checkout">
      <Step>Cart</Step>
      <Step>Delivery</Step>
      <Step>Payment</Step>
      <Step>Confirmation</Step>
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

  describe("counter", () => {
    it("shows and translates the active position", async () => {
      await renderStepper({
        value: 3,
        getLabelText: (step, count) => `Étape ${step} sur ${count}`,
      })
      expect(screen.getByText("Étape 3 sur 4")).toBeTruthy()
    })

    it("clamps the counter and hides it without steps", async () => {
      const { unmount } = await renderStepper({ value: 9 })
      expect(screen.getByText("Step 4 of 4")).toBeTruthy()
      await unmount()
      await render(<Stepper />)
      expect(screen.queryByText(/Step \d+ of/)).toBeNull()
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
          <Step />
          <Step />
          <Step />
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
          <Step />
          <Step />
          <Step />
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
          <Step status={status} testId="step" />
        </Stepper>
      ))
      const fill = screen.getByTestId("step-fill")
      expect(color(fill)).toBe(processColor(expected))
      expect(flatten(fill).width).toBe("100%")
    })

    it("wins over the position of the step", async () => {
      await renderSettled(() => (
        <Stepper value={1}>
          <Step />
          <Step status="error" testId="step" />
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
          <Step />
          <Step>Next</Step>
        </Stepper>
      )
      expect(screen.queryByText("Next")).toBeNull()
    })
  })

  describe("accessible names", () => {
    it("names each step by its position and status", async () => {
      await render(
        <Stepper>
          <Step />
          <Step status="error" />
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
          <Step />
          <Step accessibilityLabel="Done" />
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
        <Step id="step-id" testId="step" style={{ width: 60 }} />
      </Stepper>
    )
    expect(screen.getByTestId("stepper").props.nativeID).toBe("stepper-id")
    expect(flatten(screen.getByTestId("stepper"))).toMatchObject({ width: 240 })
    expect(screen.getByTestId("step").props.nativeID).toBe("step-id")
    expect(flatten(screen.getByTestId("step"))).toMatchObject({ width: 60 })
  })

  it("throws when a step is outside a stepper", async () => {
    const error = jest.spyOn(console, "error").mockImplementation(() => {})
    await expect(render(<Step />)).rejects.toThrow(
      "Step must be inside a Stepper"
    )
    error.mockRestore()
  })
})
