import type { CommonProps } from "@/interfaces/commonProps"

export enum TimelineItemState {
  completed = "completed",
  current = "current",
  upcoming = "upcoming",
}

export enum TimelineItemStatus {
  information = "information",
  warning = "warning",
  success = "success",
  error = "error",
}

export interface TimelineItemUiProps {
  /** Progress of the item. Values: `completed`, `current`, `upcoming`. Default: `upcoming`. */
  state?: TimelineItemState | `${TimelineItemState}`
  /** Colors the marker with a status color, whatever the state. Values: `information`, `warning`, `success`, `error`. Default: unset, the marker is dark blue when completed or current, grey when upcoming. */
  status?: TimelineItemStatus | `${TimelineItemStatus}`
}

/** Props for one item of a timeline. Its children are a `TimelineItemMarker`, which replaces the default marker, and a `TimelineItemContent`, shown below the state text that the item writes by itself, built by the `getStateText` of the timeline. */
export interface TimelineItemProps extends TimelineItemUiProps, CommonProps {}
