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

import type { TimelineProps } from "./timeline.types"
import {
  defaultStateText,
  TimelineContext,
  type TimelineState,
} from "./timelineContext"
import {
  getTimelineItemElements,
  withTimelineItemPosition,
} from "./timelineItems"

export type TimelineRef = HTMLOListElement
type Props = PropsWithChildren<TimelineProps>

/**
 * Timeline lists the steps of a process with a marker and a connector for each item, vertically or horizontally, and tells which ones are completed, current or upcoming. Its direct children are `TimelineItem`.
 * @param children {ReactNode} `TimelineItem` children
 * @param orientation {TimelineOrientation | `${TimelineOrientation}`} Direction of the items; defaults to `vertical`
 * @param numbered {boolean} Numbers the markers of the current and upcoming items with their position instead of a dot; defaults to `false`
 * @param getStateText {(state: TimelineItemState, status?: TimelineItemStatus) => string} Builds the text of a state, written above the content of each item; an empty text hides it; defaults to `Completed`, `In progress`, `Upcoming`
 * @param accessibilityLabel {string} Accessible name of the list
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Timeline: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineRef>
> = forwardRef<TimelineRef, Props>(
  (
    {
      orientation = "vertical",
      numbered = false,
      getStateText = defaultStateText,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const count = useMemo(
      () => getTimelineItemElements(children).length,
      [children]
    )
    const content = useMemo(
      () => withTimelineItemPosition(children),
      [children]
    )
    const state = useMemo<TimelineState>(
      () => ({ orientation, numbered, count, getStateText }),
      [orientation, numbered, count, getStateText]
    )
    const classes = useHashClass(
      clsx("timeline", `timeline--${orientation}`, className)
    )

    return (
      <TimelineContext.Provider value={state}>
        <ol
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          aria-label={accessibilityLabel}
        >
          {content}
        </ol>
      </TimelineContext.Provider>
    )
  }
)
Timeline.displayName = "Timeline"
