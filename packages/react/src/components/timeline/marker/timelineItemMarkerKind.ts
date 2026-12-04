import { Children, type ReactNode } from "react"

import type { TimelineItemState } from "../item/timelineItem.types"

export type TimelineMarkerKind = "custom" | "check" | "number" | "dot"

/** What a marker shows: its own children when it has some, a check when completed, the position when the timeline is numbered, a dot otherwise. */
export function getMarkerKind(
  state: TimelineItemState | `${TimelineItemState}`,
  children: ReactNode,
  numbered: boolean
): TimelineMarkerKind {
  if (Children.toArray(children).length > 0) return "custom"
  if (state === "completed") return "check"
  return numbered ? "number" : "dot"
}
