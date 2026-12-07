import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { TimelineItemMarker } from "../marker"
import { TimelineOrientation } from "../timeline.types"
import { useTimeline, useTimelineItemPosition } from "../timelineContext"
import { themedStyles } from "./timelineItem.styles.native"
import type { TimelineItemProps } from "./timelineItem.types"
import { splitMarker } from "./timelineItemChildren"
import {
  TimelineItemContext,
  type TimelineItemValue,
} from "./timelineItemContext"

export type TimelineItemNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TimelineItemProps>

const styles = StyleSheet.create({
  itemVertical: { flexDirection: "row" },
  itemHorizontal: { flex: 1, flexDirection: "column" },
  railVertical: { alignItems: "center" },
  railHorizontal: { flexDirection: "row", alignItems: "center" },
  bodyVertical: { flex: 1 },
  connector: { flex: 1 },
})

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
    const { mode } = useTrilogyContext()
    const { marker, content } = useMemo(() => splitMarker(children), [children])
    const caption = getStateText(state, status)
    const value = useMemo<TimelineItemValue>(
      () => ({ state, status }),
      [state, status]
    )

    return (
      <TimelineItemContext.Provider value={value}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          role="listitem"
          accessibilityState={{ selected: state === "current" }}
          style={[
            orientation === TimelineOrientation.vertical
              ? styles.itemVertical
              : styles.itemHorizontal,
            themedStyles.default[mode][
              orientation === TimelineOrientation.vertical
                ? "itemVertical"
                : "itemHorizontal"
            ],
            style as StyleProp<ViewStyle>,
          ]}
        >
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
              orientation === TimelineOrientation.vertical
                ? styles.railVertical
                : styles.railHorizontal,
              themedStyles.default[mode][
                orientation === TimelineOrientation.vertical
                  ? "railVertical"
                  : "railHorizontal"
              ],
            ]}
          >
            {marker ?? <TimelineItemMarker />}
            {position < count && (
              <View
                testID="timeline-item-connector"
                style={[
                  styles.connector,
                  themedStyles.default[mode][
                    orientation === TimelineOrientation.vertical
                      ? "connectorVertical"
                      : "connectorHorizontal"
                  ],
                  themedStyles.default[mode][
                    `connector${state[0].toUpperCase()}${state.slice(1)}`
                  ],
                ]}
              />
            )}
          </View>
          <View
            style={[
              orientation === TimelineOrientation.vertical &&
                styles.bodyVertical,
              themedStyles.default[mode][
                orientation === TimelineOrientation.vertical
                  ? "bodyVertical"
                  : "bodyHorizontal"
              ],
            ]}
          >
            {caption && (
              <Text style={themedStyles.default[mode].captionText}>
                {caption}
              </Text>
            )}
            {content}
          </View>
        </View>
      </TimelineItemContext.Provider>
    )
  }
)
TimelineItem.displayName = "TimelineItem"
