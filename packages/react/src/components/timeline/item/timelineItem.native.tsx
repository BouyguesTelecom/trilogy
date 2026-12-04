import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { TimelineItemMarker } from "../marker"
import { useTimeline, useTimelineItemPosition } from "../timelineContext"
import { useTimelineItemStyles } from "./timelineItem.styles.native"
import type { TimelineItemProps } from "./timelineItem.types"
import { splitMarker } from "./timelineItemChildren"
import {
  TimelineItemContext,
  type TimelineItemValue,
} from "./timelineItemContext"

export type TimelineItemNativeRef = ComponentRef<typeof View>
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
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItem: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemNativeRef>
> = forwardRef<TimelineItemNativeRef, Props>(
  ({ state = "upcoming", status, id, testId, style, children }, ref) => {
    const { orientation, count, getStateText } = useTimeline()
    const position = useTimelineItemPosition()
    const styles = useTimelineItemStyles()
    const { marker, content } = useMemo(() => splitMarker(children), [children])
    const caption = getStateText(state, status)
    const value = useMemo<TimelineItemValue>(
      () => ({ state, status }),
      [state, status]
    )

    const itemStyle = useMemo(
      () => [styles.item[orientation], style as StyleProp<ViewStyle>],
      [styles, orientation, style]
    )
    const connectorStyle = useMemo(
      () => [styles.connector[orientation], styles.connector[state]],
      [styles, orientation, state]
    )

    return (
      <TimelineItemContext.Provider value={value}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          role="listitem"
          accessibilityState={{ selected: state === "current" }}
          style={itemStyle}
        >
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={styles.rail[orientation]}
          >
            {marker ?? <TimelineItemMarker />}
            {position < count && (
              <View testID="timeline-item-connector" style={connectorStyle} />
            )}
          </View>
          <View style={styles.body[orientation]}>
            {caption && <Text style={styles.caption.text}>{caption}</Text>}
            {content}
          </View>
        </View>
      </TimelineItemContext.Provider>
    )
  }
)
TimelineItem.displayName = "TimelineItem"
