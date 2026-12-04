import { Children, isValidElement, type ReactNode } from "react"

import { getStepElements } from "./stepperSteps"
import { Steps } from "./steps"

/** The number of steps of the `Steps` among the children of a stepper. */
export function getStepCount(children: ReactNode): number {
  const steps = Children.toArray(children).find(
    (child) => isValidElement(child) && child.type === Steps
  )
  return isValidElement<{ children?: ReactNode }>(steps)
    ? getStepElements(steps.props.children).length
    : 0
}
