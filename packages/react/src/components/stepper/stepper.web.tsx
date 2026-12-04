import {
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
import { getStepCount } from "./stepperCount"

type Props = PropsWithChildren<StepperProps>

/**
 * Stepper shows the progress through a sequence of steps. Compose it with a `StepperLabel`, which writes the active step, and `Steps`, which wraps the `Step`.
 * @param children {ReactNode} A `StepperLabel` and `Steps`
 * @param value {number} Position of the active step, from 1; defaults to 1
 * @param stepLabel {(step: number, count: number, status?: StepStatus) => string} Builds the accessible name of a step; defaults to `Step <position> of <count>`, followed by the status when there is one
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
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const count = useMemo(() => getStepCount(children), [children])
    const state = useMemo<StepperState>(
      () => ({ value, count, stepLabel }),
      [value, count, stepLabel]
    )
    const classes = useHashClass(clsx("stepper", className))

    return (
      <StepperContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </div>
      </StepperContext.Provider>
    )
  }
)
Stepper.displayName = "Stepper"
