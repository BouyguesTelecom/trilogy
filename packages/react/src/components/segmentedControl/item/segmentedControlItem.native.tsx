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

import { useSegmentedControl } from "../segmentedControlContext"
import { useSegmentedControlItemStyles } from "./segmentedControlItem.styles.native"
import type { SegmentedControlItemProps } from "./segmentedControlItem.types"

export type SegmentedControlItemNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<SegmentedControlItemProps>

const FADE_DURATION = 250

const withText = (children: ReactNode, style: StyleProp<TextStyle>) =>
  Children.map(children, (child) =>
    typeof child === "string" || typeof child === "number" ? (
      <Text numberOfLines={1} style={style}>
        {child}
      </Text>
    ) : (
      child
    )
  )

/**
 * SegmentedControlItem is one option of a segmented control. It is selected by a press and highlighted by the marker of the control.
 * @param value {string} Identifies the item
 * @param children {ReactNode} Item content, usually a text
 * @param disabled {boolean} Prevents the item from being selected; defaults to false
 * @param accessibilityLabel {string} Accessible name when the content is not a text
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const SegmentedControlItem: ForwardRefExoticComponent<
  Props & RefAttributes<SegmentedControlItemNativeRef>
> = forwardRef<SegmentedControlItemNativeRef, Props>(
  (
    { value, disabled, accessibilityLabel, id, testId, style, children },
    ref
  ) => {
    const control = useSegmentedControl()
    const styles = useSegmentedControlItemStyles()
    const reducedMotion = useReducedMotion()
    const checked = control.value === value
    const off = control.disabled || !!disabled

    // The text fades from its own color to the color of the marker as the marker arrives.
    const progress = useSharedValue(checked ? 1 : 0)
    useEffect(() => {
      const target = checked ? 1 : 0
      progress.set(
        reducedMotion ? target : withTiming(target, { duration: FADE_DURATION })
      )
    }, [checked, progress, reducedMotion])
    const normalAnimated = useAnimatedStyle(() => ({
      opacity: 1 - progress.get(),
    }))
    const checkedAnimated = useAnimatedStyle(() => ({
      opacity: progress.get(),
    }))

    const normalChildren = useMemo(
      () => withText(children, off ? styles.text.disabled : styles.text.normal),
      [children, styles, off]
    )
    const checkedChildren = useMemo(
      () => withText(children, styles.text.checked),
      [children, styles]
    )
    const checkedLayerStyle = useMemo(
      () => [styles.layer.checked, checkedAnimated],
      [styles, checkedAnimated]
    ) as StyleProp<ViewStyle>
    const itemStyle = useMemo(
      () =>
        ({ pressed }: { pressed: boolean }) => [
          styles.item.view,
          off && !checked && styles.item.disabled,
          pressed && !checked && !off && styles.item.pressed,
          style as StyleProp<ViewStyle>,
        ],
      [styles, off, checked, style]
    )

    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        style={itemStyle}
        disabled={off}
        accessibilityRole="radio"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ checked, disabled: off }}
        onPress={(event: GestureResponderEvent) =>
          control.select(value, event as unknown as InteractionEvent)
        }
      >
        <Animated.View style={normalAnimated}>{normalChildren}</Animated.View>
        <Animated.View
          style={checkedLayerStyle}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {checkedChildren}
        </Animated.View>
      </Pressable>
    )
  }
)
SegmentedControlItem.displayName = "SegmentedControlItem"
