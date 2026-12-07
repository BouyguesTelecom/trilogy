import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  StyleSheet,
  Text,
  View,
  type AccessibilityActionEvent,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { GestureDetector, usePanGesture } from "react-native-gesture-handler"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./slider.styles.native"
import { SliderSize, type SliderMark, type SliderProps } from "./slider.types"
import {
  getClosestThumb,
  getKeyTarget,
  getThumbBounds,
  moveThumb,
  ratioToValue,
  valueToRatio,
  type SliderScale,
} from "./sliderMath"
import { useSlider } from "./useSlider"

export type SliderNativeRef = ComponentRef<typeof View>

const styles = StyleSheet.create({
  root: { alignSelf: "stretch" },
  control: { justifyContent: "center" },
  track: { position: "absolute", left: 0, right: 0 },
  range: { position: "absolute" },
  thumb: {
    position: "absolute",
    top: 0,
    borderWidth: 1,
    elevation: 2,
    shadowColor: "#000000",
    shadowOpacity: 0.16,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  mark: { position: "absolute", top: 0 },
})

const ACTION_KEYS: Record<string, string> = {
  increment: "ArrowRight",
  decrement: "ArrowLeft",
}
const ACTIONS = [{ name: "increment" }, { name: "decrement" }]

function SliderMarkLabel({
  mark,
  ratio,
  disabled,
}: {
  mark: SliderMark
  ratio: number
  disabled: boolean
}) {
  const { mode } = useTrilogyContext()
  const [width, setWidth] = useState(0)
  const position = useMemo(
    () => ({
      left: `${ratio * 100}%`,
      transform: [{ translateX: -ratio * width }],
    }),
    [ratio, width]
  ) as ViewStyle
  return (
    <View
      style={[styles.mark, position]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <Text
        style={[
          themedStyles.default[mode].markText,
          disabled && themedStyles.default[mode].markDisabledText,
        ]}
        numberOfLines={1}
      >
        {mark.label ?? mark.value}
      </Text>
    </View>
  )
}

type SharedLayout = {
  positions: SharedValue<number[]>
  width: SharedValue<number>
  scale: SliderScale
  thumbSize: number
}

function SliderRange({
  positions,
  width,
  scale,
  thumbSize,
  disabled,
  small,
}: SharedLayout & { disabled: boolean; small: boolean }) {
  const { mode } = useTrilogyContext()
  const animated = useAnimatedStyle(() => {
    const current = positions.get()
    const track = Math.max(width.get() - thumbSize, 0)
    const first = valueToRatio(current[0], scale)
    const last = valueToRatio(current[current.length - 1], scale)
    return current.length > 1
      ? { left: thumbSize / 2 + first * track, width: (last - first) * track }
      : { left: 0, width: thumbSize / 2 + last * track }
  })
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.range,
        themedStyles.default[mode].range,
        small && themedStyles.default[mode].rangeSmall,
        disabled && themedStyles.default[mode].rangeDisabled,
        animated,
      ]}
    />
  )
}

function SliderThumb({
  index,
  positions,
  width,
  scale,
  thumbSize,
  testId,
  accessibilityLabel,
  accessibilityState,
  accessibilityValue,
  accessibilityActions,
  onAccessibilityAction,
}: SharedLayout & {
  index: number
  testId?: string
  accessibilityLabel?: string
  accessibilityState: { disabled: boolean }
  accessibilityValue: { min: number; max: number; now: number; text?: string }
  accessibilityActions?: { name: string }[]
  onAccessibilityAction: (event: AccessibilityActionEvent) => void
}) {
  const { mode } = useTrilogyContext()
  const animated = useAnimatedStyle(() => ({
    left:
      valueToRatio(positions.get()[index] ?? scale.min, scale) *
      Math.max(width.get() - thumbSize, 0),
  }))
  return (
    <Animated.View
      testID={testId}
      pointerEvents="none"
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      accessibilityValue={accessibilityValue}
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={onAccessibilityAction}
      style={[styles.thumb, themedStyles.default[mode].thumb, animated]}
    />
  )
}

/**
 * Slider selects a value, or a range with several thumbs, by dragging or with assistive actions.
 * @param value {number[]} Controls the thumb values, one item per thumb
 * @param defaultValue {number[]} Initial values when uncontrolled; defaults to `[min]`
 * @param onChange {(value: number[], event?: InteractionEvent) => void} Reports the values while a thumb moves
 * @param onValueCommit {(value: number[], event?: InteractionEvent) => void} Reports the final values after a drag or action
 * @param min {number} Lowest value; defaults to 0
 * @param max {number} Highest value; defaults to 100
 * @param step {number} Increment between two values; defaults to 1
 * @param minStepsBetweenThumbs {number} Minimum number of steps between two thumbs; defaults to 0
 * @param size {SliderSize} Track thickness; defaults to `default`
 * @param disabled {boolean} Prevents interaction; defaults to false
 * @param label {string} Visible label that names the slider
 * @param marks {SliderMark[]} Values displayed below the track
 * @param thumbLabels {string[]} Accessible name of each thumb
 * @param getValueText {(value: number, index: number) => string} Spoken text of a thumb value
 * @param accessibilityLabel {string} Accessible name when there is no visible label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param name {string} Form field name; one hidden input per thumb
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Slider: ForwardRefExoticComponent<
  SliderProps & RefAttributes<SliderNativeRef>
> = forwardRef<SliderNativeRef, SliderProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      onValueCommit,
      min = 0,
      max = 100,
      step = 1,
      minStepsBetweenThumbs = 0,
      size = SliderSize.default,
      disabled = false,
      label,
      marks,
      thumbLabels,
      getValueText,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode, spacings } = useTrilogyContext()
    const thumbSize = spacings.spacingLg
    const scale = useMemo(
      () => ({ min, max, step, minStepsBetweenThumbs }),
      [min, max, step, minStepsBetweenThumbs]
    )
    const { values, setThumb, commit } = useSlider({
      value,
      defaultValue,
      onChange,
      onValueCommit,
      ...scale,
    })
    const small = size === SliderSize.small

    // The drag runs on the UI thread: thumbs follow the finger without waiting for a React render.
    const positions = useSharedValue(values)
    const width = useSharedValue(0)
    const activeThumb = useSharedValue(-1)
    const dragging = useSharedValue(false)
    useEffect(() => {
      if (!dragging.get()) positions.set(values)
    }, [values, positions, dragging])

    const reportThumb = useCallback(
      (index: number, next: number) => setThumb(index, next),
      [setThumb]
    )
    const reportCommit = useCallback(() => commit(), [commit])

    // Claims horizontal drags from the first touch so a parent swipe-back gesture cannot take them.
    const pan = usePanGesture({
      enabled: !disabled,
      minDistance: 0,
      shouldCancelWhenOutside: false,
      onBegin: (event) => {
        "worklet"
        dragging.set(true)
        activeThumb.set(-1)
        const track = width.get() - thumbSize
        const target = ratioToValue(
          track > 0 ? (event.x - thumbSize / 2) / track : 0,
          scale
        )
        const current = positions.get()
        activeThumb.set(getClosestThumb(current, target))
        const next = moveThumb(current, activeThumb.get(), target, scale)
        if (next !== current) {
          positions.set(next)
          scheduleOnRN(reportThumb, activeThumb.get(), target)
        }
      },
      onUpdate: (event) => {
        "worklet"
        if (activeThumb.get() < 0) return
        const track = width.get() - thumbSize
        const target = ratioToValue(
          track > 0 ? (event.x - thumbSize / 2) / track : 0,
          scale
        )
        const current = positions.get()
        const next = moveThumb(current, activeThumb.get(), target, scale)
        if (next !== current) {
          positions.set(next)
          scheduleOnRN(reportThumb, activeThumb.get(), target)
        }
      },
      onFinalize: () => {
        "worklet"
        dragging.set(false)
        activeThumb.set(-1)
        scheduleOnRN(reportCommit)
      },
    })

    const multiple = values.length > 1
    const baseName = label ?? accessibilityLabel
    const layout = { positions, width, scale, thumbSize }

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.root,
          themedStyles.default[mode].root,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {label && (
          <Text
            style={[
              themedStyles.default[mode].label,
              disabled && themedStyles.default[mode].labelDisabled,
            ]}
          >
            {label}
          </Text>
        )}
        <GestureDetector gesture={pan}>
          <View
            testID={testId ? `${testId}-control` : undefined}
            style={[styles.control, themedStyles.default[mode].control]}
            onLayout={(event: LayoutChangeEvent) => {
              width.set(event.nativeEvent.layout.width)
            }}
          >
            <View
              pointerEvents="none"
              style={[
                styles.track,
                themedStyles.default[mode].track,
                small && themedStyles.default[mode].trackSmall,
              ]}
            />
            <SliderRange {...layout} disabled={disabled} small={small} />
            {values.map((current, index) => {
              const { lower, upper } = getThumbBounds(values, index, scale)
              const thumbLabel =
                thumbLabels?.[index] ??
                (multiple && baseName ? `${baseName} ${index + 1}` : baseName)
              return (
                <SliderThumb
                  key={index}
                  {...layout}
                  index={index}
                  testId={testId ? `${testId}-thumb-${index}` : undefined}
                  accessibilityLabel={thumbLabel}
                  accessibilityState={{ disabled }}
                  accessibilityValue={{
                    min: lower,
                    max: upper,
                    now: current,
                    text:
                      getValueText?.(current, index) ??
                      marks?.find((mark) => mark.value === current)?.label,
                  }}
                  accessibilityActions={disabled ? undefined : ACTIONS}
                  onAccessibilityAction={(event) => {
                    const key = ACTION_KEYS[event.nativeEvent.actionName]
                    const target = key
                      ? getKeyTarget(key, current, { lower, upper }, scale)
                      : null
                    if (target === null) return
                    const source = event as unknown as InteractionEvent
                    setThumb(index, target, source)
                    commit(source)
                  }}
                />
              )
            })}
          </View>
        </GestureDetector>
        {marks && marks.length > 0 && (
          <View
            style={themedStyles.default[mode].marks}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {marks.map((mark) => (
              <SliderMarkLabel
                key={mark.value}
                mark={mark}
                ratio={valueToRatio(mark.value, scale)}
                disabled={disabled}
              />
            ))}
          </View>
        )}
      </View>
    )
  }
)
Slider.displayName = "Slider"
