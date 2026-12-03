import {
  Children,
  createElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { ProgressCircleItem, type ProgressCircleItemProps } from "./item"
import {
  ProgressCircleItemContext,
  type ProgressCircleItemState,
} from "./progressCircleContext"

/** The `ProgressCircleItem` elements among some children, in order. */
export function getItemElements(
  children: ReactNode
): ReactElement<ProgressCircleItemProps>[] {
  return Children.toArray(children).filter(
    (child): child is ReactElement<ProgressCircleItemProps> =>
      isValidElement(child) && child.type === ProgressCircleItem
  )
}

/** Gives each item its own state; other children are kept as they are. */
export function provideItemStates(
  children: ReactNode,
  states: ProgressCircleItemState[]
): ReactNode[] {
  let index = 0
  return Children.toArray(children).map((child) => {
    if (isValidElement(child) && child.type === ProgressCircleItem) {
      return createElement(
        ProgressCircleItemContext.Provider,
        { key: child.key, value: states[index++] },
        child
      )
    }
    return child
  })
}
