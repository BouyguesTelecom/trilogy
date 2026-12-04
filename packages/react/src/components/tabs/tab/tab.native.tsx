import {
  Children,
  forwardRef,
  useEffect,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type ReactNode,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTabList } from "../list/tabListContext"
import { useTabs } from "../tabsContext"
import { useTabsIndex } from "../tabsIndex"
import { useTabStyles } from "./tab.styles.native"
import type { TabProps } from "./tab.types"

export type TabNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TabProps>

const SLIDE_DURATION = 250

const isText = (child: ReactNode): child is string | number =>
  typeof child === "string" || typeof child === "number"

/**
 * Tab is one option of a tab list. Its children are stacked in a column with the same gap, for example a badge, an icon and a text, above an underline that marks the selected tab. It is selected by a press and shows its `TabPanel`.
 * @param children {ReactNode} Content of the tab, stacked in a column: texts become the label, other elements (an icon, a `Sticker`) are kept as they are
 * @param value {string | number} Identifies the tab and its panel; defaults to the position of the tab, from 0
 * @param disabled {boolean} Prevents the tab from being selected; defaults to false
 * @param accessibilityLabel {string} Accessible name when the content has no text
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tab: ForwardRefExoticComponent<
  Props & RefAttributes<TabNativeRef>
> = forwardRef<TabNativeRef, Props>(
  ({ value, disabled, accessibilityLabel, testId, style, children }, ref) => {
    const tabs = useTabs()
    const list = useTabList()
    const index = useTabsIndex()
    const styles = useTabStyles()
    const reducedMotion = useReducedMotion()
    const tabValue = value ?? index
    const selected = tabs.value === tabValue
    const color = list.color

    // The underline grows from the middle of the tab when it is selected.
    const progress = useSharedValue(selected ? 1 : 0)
    useEffect(() => {
      const target = selected ? 1 : 0
      progress.set(
        reducedMotion
          ? target
          : withTiming(target, { duration: SLIDE_DURATION })
      )
    }, [selected, progress, reducedMotion])
    const indicatorAnimated = useAnimatedStyle(() => ({
      transform: [{ scaleX: progress.get() }],
    }))

    const labelStyle = useMemo(
      () => [
        styles.label.text,
        styles.label.overlay,
        styles.textColor[color],
        selected && styles.weight.selected,
        disabled && styles.disabled.text,
      ],
      [styles, color, selected, disabled]
    ) as StyleProp<TextStyle>
    const sizerStyle = useMemo(
      () => [styles.label.sizer, styles.textColor[color]],
      [styles, color]
    )
    // Texts become the label, with a bold invisible copy that keeps the width of the tab when it is selected.
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          isText(child) ? (
            <View style={styles.label.view}>
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                <Text numberOfLines={1} style={sizerStyle}>
                  {child}
                </Text>
              </View>
              <Text numberOfLines={1} style={labelStyle}>
                {child}
              </Text>
            </View>
          ) : (
            child
          )
        ),
      [children, styles, sizerStyle, labelStyle]
    )
    const name = useMemo(
      () =>
        accessibilityLabel ??
        (Children.toArray(children).filter(isText).join(" ") || undefined),
      [accessibilityLabel, children]
    )
    const trackStyle = useMemo(
      () => [
        styles.line.track,
        color === "inverse" && styles.line.trackInverse,
        disabled && styles.disabled.line,
      ],
      [styles, color, disabled]
    )
    const indicatorStyle = useMemo(
      () => [styles.line.indicator, styles.lineColor[color], indicatorAnimated],
      [styles, color, indicatorAnimated]
    ) as StyleProp<ViewStyle>
    const tabStyle = useMemo(
      () =>
        ({ pressed }: { pressed: boolean }) => [
          styles.tab.view,
          list.fullWidth && styles.tab.fullWidth,
          pressed && !disabled && styles.tab.pressed,
          style as StyleProp<ViewStyle>,
        ],
      [styles, list.fullWidth, disabled, style]
    )

    return (
      <Pressable
        ref={ref}
        testID={testId}
        style={tabStyle}
        disabled={disabled}
        accessibilityRole="tab"
        accessibilityLabel={name}
        accessibilityState={{ selected, disabled: !!disabled }}
        onPress={(event: GestureResponderEvent) =>
          tabs.select(tabValue, event as unknown as InteractionEvent)
        }
      >
        {content}
        <View style={trackStyle} pointerEvents="none" />
        <Animated.View style={indicatorStyle} pointerEvents="none" />
      </Pressable>
    )
  }
)
Tab.displayName = "Tab"
