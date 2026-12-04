import {
  Children,
  createElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { TimelineItem } from "./item"
import type { TimelineItemProps } from "./item/timelineItem.types"
import { TimelineItemPositionContext } from "./timelineContext"

type ItemElement = ReactElement<TimelineItemProps & { children?: ReactNode }>

/** The `TimelineItem` elements among the children, in order. */
export function getTimelineItemElements(children: ReactNode): ItemElement[] {
  return Children.toArray(children).filter(
    (child): child is ItemElement =>
      isValidElement(child) && child.type === TimelineItem
  )
}

/** Wraps each item with its position, from 1. */
export function withTimelineItemPosition(children: ReactNode): ReactNode[] {
  let position = 0
  return Children.toArray(children).map((child) =>
    isValidElement(child) && child.type === TimelineItem
      ? createElement(
          TimelineItemPositionContext.Provider,
          { key: child.key ?? undefined, value: ++position },
          child
        )
      : child
  )
}
