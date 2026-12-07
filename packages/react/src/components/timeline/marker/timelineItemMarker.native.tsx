import {
  forwardRef,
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
import Svg, { Path } from "react-native-svg"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useTimelineItem } from "../item/timelineItemContext"
import { useTimeline, useTimelineItemPosition } from "../timelineContext"
import { themedStyles } from "./timelineItemMarker.styles.native"
import type { TimelineItemMarkerProps } from "./timelineItemMarker.types"
import { getMarkerKind } from "./timelineItemMarkerKind"

export type TimelineItemMarkerNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TimelineItemMarkerProps>

const styles = StyleSheet.create({
  marker: { alignItems: "center", justifyContent: "center" },
})

/**
 * TimelineItemMarker is the marker of a timeline item, a circle on its rail. Without children it shows a check when the item is completed, its position when the timeline is `numbered`, and a dot otherwise; with children, it shows them instead, for example an icon.
 * @param children {ReactNode} Content of the marker replacing the default one; unset by default
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TimelineItemMarker: ForwardRefExoticComponent<
  Props & RefAttributes<TimelineItemMarkerNativeRef>
> = forwardRef<TimelineItemMarkerNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { state, status } = useTimelineItem()
    const { numbered } = useTimeline()
    const position = useTimelineItemPosition()
    const { mode } = useTrilogyContext()
    const kind = getMarkerKind(state, children, numbered)

    const small = kind === "dot" && state === "upcoming"

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId ?? "timeline-item-marker"}
        style={[
          styles.marker,
          themedStyles.default[mode].markerView,
          themedStyles.default[mode][
            `marker${state[0].toUpperCase()}${state.slice(1)}`
          ],
          status &&
            themedStyles.default[mode][
              `status${status[0].toUpperCase()}${status.slice(1)}`
            ],
          small && themedStyles.default[mode].markerSmall,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {kind === "custom" && children}
        {kind === "number" && (
          <Text style={themedStyles.default[mode].numberText}>{position}</Text>
        )}
        {kind === "check" && (
          <Svg width={16} height={16} viewBox="0 0 12 12" fill="none">
            <Path
              d="M2.5 6.5 5 9l4.5-5"
              stroke={themedStyles.default[mode].checkText.color as string}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        )}
        {kind === "dot" && !small && (
          <View style={themedStyles.default[mode].dotView} />
        )}
      </View>
    )
  }
)
TimelineItemMarker.displayName = "TimelineItemMarker"
