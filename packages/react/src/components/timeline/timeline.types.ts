import type { AccessibilityProps } from "@/interfaces/accessibilityProps"
import type { CommonProps } from "@/interfaces/commonProps"

import type {
  TimelineItemState,
  TimelineItemStatus,
} from "./item/timelineItem.types"

export enum TimelineOrientation {
  horizontal = "horizontal",
  vertical = "vertical",
}

export interface TimelineUiProps {
  /** Direction of the items. Values: `horizontal`, `vertical`. Default: `vertical`. */
  orientation?: TimelineOrientation | `${TimelineOrientation}`
  /** Numbers the markers of the current and upcoming items with their position, from 1, instead of a dot. A completed item keeps its check. Default: `false`. */
  numbered?: boolean
}

export interface TimelineProps
  extends TimelineUiProps, AccessibilityProps, CommonProps {
  /** Builds the text each item writes above its content for its state, and its status when it has one. An empty text hides it. Default: `Completed`, `In progress`, `Upcoming`. */
  getStateText?: (
    state: TimelineItemState | `${TimelineItemState}`,
    status?: TimelineItemStatus | `${TimelineItemStatus}`
  ) => string
}
