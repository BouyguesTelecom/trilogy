import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useTimelineStyles } from "./timeline.styles.native"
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

export type TimelineNativeRef = ComponentRef<typeof View>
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
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Timeline: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineNativeRef>
> = forwardRef<TimelineNativeRef, Props>(
  (
    {
      orientation = "vertical",
      numbered = false,
      getStateText = defaultStateText,
      accessibilityLabel,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const styles = useTimelineStyles()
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
    const rootStyle = useMemo(
      () => [styles.root[orientation], style as StyleProp<ViewStyle>],
      [styles, orientation, style]
    )

    return (
      <TimelineContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          role="list"
          accessibilityLabel={accessibilityLabel}
          style={rootStyle}
        >
          {content}
        </View>
      </TimelineContext.Provider>
    )
  }
)
Timeline.displayName = "Timeline"
