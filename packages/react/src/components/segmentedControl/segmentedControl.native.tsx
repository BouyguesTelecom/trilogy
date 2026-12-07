import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./segmentedControl.styles.native"
import type { SegmentedControlProps } from "./segmentedControl.types"
import {
  SegmentedControlContext,
  type SegmentedControlState,
} from "./segmentedControlContext"
import { getSegmentedControlEntries, getTabStop } from "./segmentedControlItems"
import { useSegmentedControlValue } from "./useSegmentedControlValue"

export type SegmentedControlNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<SegmentedControlProps>

const SLIDE_DURATION = 250
const DISABLED_OPACITY = 0.6

const styles = StyleSheet.create({
  root: { alignSelf: "stretch", borderWidth: 1 },
  track: { flexDirection: "row" },
  indicator: { position: "absolute", top: 0, bottom: 0, left: 0 },
})

/**
 * SegmentedControl is a group of exclusive options. The selected item is highlighted by a marker that slides to it. Compose it with `SegmentedControlItem` placed directly inside it.
 * @param children {ReactNode} `SegmentedControlItem` children
 * @param value {string} Controls the selected item, by its value
 * @param defaultValue {string} Initially selected item when uncontrolled
 * @param onChange {(value: string, event: InteractionEvent) => void} Reports the chosen item and the event that chose it
 * @param disabled {boolean} Turns every item off; defaults to false
 * @param accessibilityLabel {string} Accessible name of the group
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const SegmentedControl: ForwardRefExoticComponent<
  Props & RefAttributes<SegmentedControlNativeRef>
> = forwardRef<SegmentedControlNativeRef, Props>(
  (
    {
      value,
      defaultValue,
      onChange,
      disabled = false,
      accessibilityLabel,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const { mode, spacings } = useTrilogyContext()
    const gap = spacings.spacingXxs
    const reducedMotion = useReducedMotion()
    const { value: current, select } = useSegmentedControlValue({
      value,
      defaultValue,
      onChange,
    })
    const entries = useMemo(
      () => getSegmentedControlEntries(children, disabled),
      [children, disabled]
    )
    const state = useMemo<SegmentedControlState>(
      () => ({
        value: current,
        disabled,
        tabStop: getTabStop(entries, current),
        select,
      }),
      [current, disabled, entries, select]
    )
    const selectedIndex = entries.findIndex((entry) => entry.value === current)
    const selectedDisabled = entries[selectedIndex]?.disabled ?? false

    const [width, setWidth] = useState(0)
    const count = entries.length
    const itemWidth = count > 0 ? (width - (count - 1) * gap) / count : 0
    const position = useSharedValue(0)
    const measured = useRef(false)
    useEffect(() => {
      if (itemWidth <= 0) return
      const target = Math.max(selectedIndex, 0) * (itemWidth + gap)
      // The first measure and reduced motion place the marker without sliding.
      position.set(
        measured.current && !reducedMotion
          ? withTiming(target, { duration: SLIDE_DURATION })
          : target
      )
      measured.current = true
    }, [selectedIndex, itemWidth, gap, position, reducedMotion])

    const indicatorAnimated = useAnimatedStyle(() => ({
      width: itemWidth,
      opacity:
        selectedIndex >= 0 ? (selectedDisabled ? DISABLED_OPACITY : 1) : 0,
      transform: [{ translateX: position.get() }],
    }))
    const onLayout = (event: LayoutChangeEvent) =>
      setWidth(event.nativeEvent.layout.width)

    return (
      <SegmentedControlContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={[
            styles.root,
            themedStyles.default[mode].root,
            style as StyleProp<ViewStyle>,
          ]}
          accessibilityRole="radiogroup"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled }}
        >
          <View
            testID="segmented-control-track"
            style={[styles.track, themedStyles.default[mode].track]}
            onLayout={onLayout}
          >
            <Animated.View
              testID="segmented-control-indicator"
              pointerEvents="none"
              style={[
                styles.indicator,
                themedStyles.default[mode].indicator,
                indicatorAnimated,
              ]}
            />
            {children}
          </View>
        </View>
      </SegmentedControlContext.Provider>
    )
  }
)
SegmentedControl.displayName = "SegmentedControl"
