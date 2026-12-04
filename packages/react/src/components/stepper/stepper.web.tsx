import {
  Children,
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { StepperProps } from "./stepper.types"
import {
  defaultStepLabel,
  StepperContext,
  type StepperState,
} from "./stepperContext"
import { defaultLabelText, getDisplayedStep } from "./stepperLabelText"
import { getStepElements, withStepPosition } from "./stepperSteps"

type Props = PropsWithChildren<StepperProps>

/**
 * Stepper shows the progress through a sequence of steps.
 * @param children {ReactNode} Step elements in sequence
 * @param value {number} Position of the active step, from 1; defaults to 1
 * @param stepLabel {(step: number, count: number, status?: StepStatus) => string} Builds the accessible name of a step; defaults to `Step <position> of <count>`, followed by the status when there is one
 * @param getLabelText {(step: number, count: number) => string} Builds the visible step counter; defaults to `Step <step> of <count>`
 * @param accessibilityLabel {string} Accessible name of the step list
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Stepper: ForwardRefExoticComponent<
  Props & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, Props>(
  (
    {
      value = 1,
      stepLabel = defaultStepLabel,
      getLabelText = defaultLabelText,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const steps = useMemo(() => getStepElements(children), [children])
    const content = useMemo(() => withStepPosition(children), [children])
    const count = steps.length
    const label = steps[value - 1]?.props.children
    const state = useMemo<StepperState>(
      () => ({ value, count, stepLabel }),
      [value, count, stepLabel]
    )
    const classes = useHashClass(clsx("stepper", className))
    const counterClass = useHashClass("stepper-label")
    const stepsClass = useHashClass("steps")
    const labelClass = useHashClass("steps-label")
    const listClass = useHashClass("steps-list")

    return (
      <StepperContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {count > 0 && (
            <span className={counterClass}>
              {getLabelText(getDisplayedStep(value, count), count)}
            </span>
          )}
          <div className={stepsClass}>
            {Children.count(label) > 0 && (
              <div className={labelClass}>{label}</div>
            )}
            <ol className={listClass} aria-label={accessibilityLabel}>
              {content}
            </ol>
          </div>
        </div>
      </StepperContext.Provider>
    )
  }
)
Stepper.displayName = "Stepper"
