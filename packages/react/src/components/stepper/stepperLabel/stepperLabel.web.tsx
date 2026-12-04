import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useStepper } from "../stepperContext"
import type { StepperLabelProps } from "./stepperLabel.types"
import { defaultLabelText, getDisplayedStep } from "./stepperLabelText"

export type StepperLabelRef = HTMLSpanElement

/**
 * StepperLabel writes the active step and the number of steps above the steps, for example "Step 2 of 4". The text is built by the component, so the consumer never writes it.
 * @param getLabelText {(step: number, count: number) => string} Builds the text from the active step and the number of steps; defaults to `Step <step> of <count>`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const StepperLabel: ForwardRefExoticComponent<
  StepperLabelProps & RefAttributes<StepperLabelRef>
> = forwardRef<StepperLabelRef, StepperLabelProps>(
  ({ getLabelText = defaultLabelText, id, testId, className, style }, ref) => {
    const { value, count } = useStepper()
    const classes = useHashClass(clsx("stepper-label", className))
    if (count < 1) return null

    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {getLabelText(getDisplayedStep(value, count), count)}
      </span>
    )
  }
)
StepperLabel.displayName = "StepperLabel"
