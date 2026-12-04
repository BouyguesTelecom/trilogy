import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { TimelineItemMarker } from "../marker"
import { useTimeline, useTimelineItemPosition } from "../timelineContext"
import type { TimelineItemProps } from "./timelineItem.types"
import { splitMarker } from "./timelineItemChildren"
import {
  TimelineItemContext,
  type TimelineItemValue,
} from "./timelineItemContext"

export type TimelineItemRef = HTMLLIElement
type Props = PropsWithChildren<TimelineItemProps>

/**
 * TimelineItem is one step of a timeline. It shows its marker, a connector to the next item, the text of its state, for example "Completed", and its content. Compose it with a `TimelineItemMarker`, which replaces the default marker, and a `TimelineItemContent`. The state text is built by the `getStateText` of the timeline.
 * @param children {ReactNode} A `TimelineItemMarker`, optional, and a `TimelineItemContent`
 * @param state {TimelineItemState | `${TimelineItemState}`} Progress of the item; defaults to `upcoming`
 * @param status {TimelineItemStatus | `${TimelineItemStatus}`} Colors the marker with a status color, whatever the state; unset by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItem: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemRef>
> = forwardRef<TimelineItemRef, Props>(
  (
    { state = "upcoming", status, id, testId, className, style, children },
    ref
  ) => {
    const { count, getStateText } = useTimeline()
    const position = useTimelineItemPosition()
    const { marker, content } = useMemo(() => splitMarker(children), [children])
    const caption = getStateText(state, status)
    const value = useMemo<TimelineItemValue>(
      () => ({ state, status }),
      [state, status]
    )
    const classes = useHashClass(
      clsx(
        "timeline-item",
        `timeline-item--${state}`,
        status && `timeline-item--status-${status}`,
        className
      )
    )
    const railClass = useHashClass("timeline-item-rail")
    const connectorClass = useHashClass("timeline-item-connector")
    const bodyClass = useHashClass("timeline-item-body")
    const captionClass = useHashClass("timeline-item-caption")

    return (
      <TimelineItemContext.Provider value={value}>
        <li
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          aria-current={state === "current" ? "step" : undefined}
        >
          <div className={railClass} aria-hidden="true">
            {marker ?? <TimelineItemMarker />}
            {position < count && <span className={connectorClass} />}
          </div>
          <div className={bodyClass}>
            {caption && <span className={captionClass}>{caption}</span>}
            {content}
          </div>
        </li>
      </TimelineItemContext.Provider>
    )
  }
)
TimelineItem.displayName = "TimelineItem"
