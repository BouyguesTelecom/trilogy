import { createContext, useContext, type Context } from "react"

import type {
  TimelineItemState,
  TimelineItemStatus,
} from "./item/timelineItem.types"
import type { TimelineOrientation } from "./timeline.types"

export interface TimelineState {
  orientation: TimelineOrientation | `${TimelineOrientation}`
  numbered: boolean
  count: number
  getStateText: (
    state: TimelineItemState | `${TimelineItemState}`,
    status?: TimelineItemStatus | `${TimelineItemStatus}`
  ) => string
}

export const TimelineContext: Context<TimelineState | null> =
  createContext<TimelineState | null>(null)

export function useTimeline(): TimelineState {
  const context = useContext(TimelineContext)
  if (!context) throw new Error("TimelineItem must be inside a Timeline")
  return context
}

/** Position of a `TimelineItem` among the items of its timeline, from 1. */
export const TimelineItemPositionContext: Context<number> =
  createContext<number>(0)

export const useTimelineItemPosition = (): number =>
  useContext(TimelineItemPositionContext)

const STATE_TEXT: Record<TimelineItemState, string> = {
  completed: "Completed",
  current: "In progress",
  upcoming: "Upcoming",
}

export const defaultStateText = (
  state: TimelineItemState | `${TimelineItemState}`
): string => STATE_TEXT[state as TimelineItemState]
