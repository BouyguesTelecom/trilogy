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

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { useSegmentedControl } from "../segmentedControlContext"
import { styles, themedStyles } from "./segmentedControlItem.styles.native"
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
    const { mode, theme } = useTrilogyContext()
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
      () =>
        withText(
          children,
          off
            ? themedStyles[theme][mode].textDisabled
            : themedStyles[theme][mode].textNormal
        ),
      [children, mode, off, theme]
    )
    const checkedChildren = useMemo(
      () => withText(children, themedStyles[theme][mode].textChecked),
      [children, mode, theme]
    )
    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        style={({ pressed }) => [
          styles.item,
          themedStyles[theme][mode].item,
          off && !checked && themedStyles[theme][mode].itemDisabled,
          pressed && !checked && !off && themedStyles[theme][mode].itemPressed,
          style as StyleProp<ViewStyle>,
        ]}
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
          style={[styles.layer, checkedAnimated]}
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
