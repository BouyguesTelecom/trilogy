import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useStepper, useStepPosition } from "../stepperContext"
import type { StepProps } from "./step.types"

export type StepRef = HTMLLIElement
type Props = PropsWithChildren<StepProps>

/**
 * Step is one bar of a stepper. It is dark blue when it is the active step or comes before it, grey otherwise, or colored by its `status`. Its children are shown by `Stepper` above the bars while it is the active step, as the label of the step.
 * @param children {ReactNode} Label of the step, shown above the bars while this step is the active one; a text is styled as the label
 * @param status {StepStatus | `${StepStatus}`} Colors the step with a status color; unset by default
 * @param accessibilityLabel {string} Accessible name of the step; defaults to the `stepLabel` of the stepper
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Step: ForwardRefExoticComponent<Props & RefAttributes<StepRef>> =
  forwardRef<StepRef, Props>(
    ({ status, accessibilityLabel, id, testId, className, style }, ref) => {
      const { value, count, stepLabel } = useStepper()
      const position = useStepPosition()
      const classes = useHashClass(
        clsx(
          "step",
          position <= value && "step--reached",
          status && `step--status-${status}`,
          className
        )
      )

      return (
        <li
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          aria-label={accessibilityLabel ?? stepLabel(position, count, status)}
          aria-current={position === value ? "step" : undefined}
        />
      )
    }
  )
Step.displayName = "Step"
