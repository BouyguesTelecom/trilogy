import { createContext, useContext, type Context } from "react"

import type {
  TimelineItemState,
  TimelineItemStatus,
} from "./timelineItem.types"

export interface TimelineItemValue {
  state: TimelineItemState | `${TimelineItemState}`
  status?: TimelineItemStatus | `${TimelineItemStatus}`
}

/** State and status of the `TimelineItem` that contains the reader. */
export const TimelineItemContext: Context<TimelineItemValue | null> =
  createContext<TimelineItemValue | null>(null)

export function useTimelineItem(): TimelineItemValue {
  const value = useContext(TimelineItemContext)
  if (!value)
    throw new Error("TimelineItemMarker must be inside a TimelineItem")
  return value
}
