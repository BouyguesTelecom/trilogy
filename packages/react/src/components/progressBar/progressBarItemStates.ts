import {
  Children,
  createElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { ProgressBarItem, type ProgressBarItemProps } from "./item"
import {
  ProgressBarItemContext,
  type ProgressBarItemState,
} from "./progressBarContext"

/** The `ProgressBarItem` elements among some children, in order. */
export function getItemElements(
  children: ReactNode
): ReactElement<ProgressBarItemProps>[] {
  return Children.toArray(children).filter(
    (child): child is ReactElement<ProgressBarItemProps> =>
      isValidElement(child) && child.type === ProgressBarItem
  )
}

/** Gives each item its own state; other children are kept as they are. */
export function provideItemStates(
  children: ReactNode,
  states: ProgressBarItemState[]
): ReactNode[] {
  let index = 0
  return Children.toArray(children).map((child) => {
    if (isValidElement(child) && child.type === ProgressBarItem) {
      return createElement(
        ProgressBarItemContext.Provider,
        { key: child.key, value: states[index++] },
        child
      )
    }
    return child
  })
}
