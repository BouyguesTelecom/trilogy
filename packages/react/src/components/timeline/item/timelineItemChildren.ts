import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { TimelineItemMarker } from "../marker"

/** Splits the children of an item into its `TimelineItemMarker`, if any, and the rest. */
export function splitMarker(children: ReactNode): {
  marker: ReactElement | undefined
  content: ReactNode[]
} {
  const all = Children.toArray(children)
  const marker = all.find(
    (child): child is ReactElement =>
      isValidElement(child) && child.type === TimelineItemMarker
  )
  return { marker, content: all.filter((child) => child !== marker) }
}
