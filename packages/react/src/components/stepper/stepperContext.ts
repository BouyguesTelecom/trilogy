import { createContext, useContext, type Context } from "react"

import type { StepStatus } from "./step/step.types"

export interface StepperState {
  /** Position of the active step, from 1. */
  value: number
  count: number
  stepLabel: (
    step: number,
    count: number,
    status?: StepStatus | `${StepStatus}`
  ) => string
}

export const StepperContext: Context<StepperState | null> =
  createContext<StepperState | null>(null)

export function useStepper(): StepperState {
  const context = useContext(StepperContext)
  if (!context) throw new Error("Step must be inside a Stepper")
  return context
}

/** Position of a `Step` among the steps of its stepper, from 1. */
export const StepPositionContext: Context<number> = createContext<number>(0)

export const useStepPosition = (): number => useContext(StepPositionContext)

export const defaultStepLabel = (
  step: number,
  count: number,
  status?: StepStatus | `${StepStatus}`
): string => `Step ${step} of ${count}${status ? `, ${status}` : ""}`
