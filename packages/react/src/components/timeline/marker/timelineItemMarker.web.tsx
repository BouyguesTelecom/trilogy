import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useTimelineItem } from "../item/timelineItemContext"
import { useTimeline, useTimelineItemPosition } from "../timelineContext"
import type { TimelineItemMarkerProps } from "./timelineItemMarker.types"
import { getMarkerKind } from "./timelineItemMarkerKind"

export type TimelineItemMarkerRef = HTMLSpanElement
type Props = PropsWithChildren<TimelineItemMarkerProps>

/**
 * TimelineItemMarker is the marker of a timeline item, a circle on its rail. Without children it shows a check when the item is completed, its position when the timeline is `numbered`, and a dot otherwise; with children, it shows them instead, for example an icon.
 * @param children {ReactNode} Content of the marker replacing the default one; unset by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItemMarker: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemMarkerRef>
> = forwardRef<TimelineItemMarkerRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const { state } = useTimelineItem()
    const { numbered } = useTimeline()
    const position = useTimelineItemPosition()
    const kind = getMarkerKind(state, children, numbered)
    const classes = useHashClass(
      clsx("timeline-item-marker", `timeline-item-marker--${kind}`, className)
    )

    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {kind === "custom" && children}
        {kind === "number" && position}
        {kind === "check" && (
          <svg
            width="16"
            height="16"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.5 6.5 5 9l4.5-5" />
          </svg>
        )}
      </span>
    )
  }
)
TimelineItemMarker.displayName = "TimelineItemMarker"
