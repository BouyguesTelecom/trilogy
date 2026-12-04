import {
  Children,
  createElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { Step } from "./step"
import type { StepProps } from "./step/step.types"
import { StepPositionContext } from "./stepperContext"

/** The `Step` elements among the children, in order. */
export function getStepElements(
  children: ReactNode
): ReactElement<StepProps & { children?: ReactNode }>[] {
  return Children.toArray(children).filter(
    (child): child is ReactElement<StepProps & { children?: ReactNode }> =>
      isValidElement(child) && child.type === Step
  )
}

/** Wraps each step with its position, from 1. */
export function withStepPosition(children: ReactNode): ReactNode[] {
  let position = 0
  return Children.toArray(children).map((child) =>
    isValidElement(child) && child.type === Step
      ? createElement(
          StepPositionContext.Provider,
          { key: child.key ?? undefined, value: ++position },
          child
        )
      : child
  )
}
