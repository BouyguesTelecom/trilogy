import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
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

import { Label } from "../label/label.native"
import { useSwitchStyles } from "./switch.styles.native"
import { SwitchLabelPlacement, type SwitchProps } from "./switch.types"
import { useSwitchState } from "./switchState"

export type SwitchNativeRef = ComponentRef<typeof Pressable>

const SLIDE_DURATION = 150

/**
 * Switch turns a setting on or off. It is a pressable element with the `switch` role, drawn as a track with a thumb that slides, and an optional label before or after it.
 * @param label {ReactNode} Label of the switch; optional
 * @param labelPlacement {SwitchLabelPlacement | `${SwitchLabelPlacement}`} Side of the control where the label sits: `left` or `right`; defaults to `right`
 * @param fullWidth {boolean} Takes the full width, with the label and the control at the two ends; defaults to `false`
 * @param checked {boolean} Whether the switch is on, for a controlled switch
 * @param defaultChecked {boolean} Whether the switch is initially on, for an uncontrolled switch; defaults to `false`
 * @param disabled {boolean} Prevents the user from turning the switch on or off; defaults to `false`
 * @param onCheckedChange {(checked: boolean, event: InteractionEvent) => void} Called with the next value and the causing event when the user turns the switch on or off
 * @param accessibilityLabel {string} Accessible name of the switch, replacing the one from its label
 * @param id {string} Native identifier of the switch
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Switch: ForwardRefExoticComponent<
  SwitchProps & RefAttributes<SwitchNativeRef>
> = forwardRef<SwitchNativeRef, SwitchProps>(
  (
    {
      label,
      labelPlacement = SwitchLabelPlacement.right,
      fullWidth,
      checked,
      defaultChecked,
      disabled = false,
      onCheckedChange,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const state = useSwitchState({
      checked,
      defaultChecked,
      disabled,
      onCheckedChange,
    })
    const { setChecked } = state
    const styles = useSwitchStyles()
    const reducedMotion = useReducedMotion()
    const travel =
      (styles.track.view.width as number) -
      (styles.track.view.padding as number) * 2 -
      (styles.thumb.view.width as number)

    const progress = useSharedValue(state.checked ? 1 : 0)
    useEffect(() => {
      const target = state.checked ? 1 : 0
      progress.set(
        reducedMotion
          ? target
          : withTiming(target, { duration: SLIDE_DURATION })
      )
    }, [state.checked, progress, reducedMotion])
    const slide = useAnimatedStyle(() => ({
      transform: [{ translateX: progress.get() * travel }],
    }))

    const onPress = useCallback(
      (event: GestureResponderEvent) =>
        setChecked(!state.checked, event as unknown as InteractionEvent),
      [setChecked, state.checked]
    )
    const rootStyle = useMemo(
      () => [
        styles.root.view,
        fullWidth ? styles.root.fullWidth : styles.root.fit,
        style as StyleProp<ViewStyle>,
      ],
      [styles, fullWidth, style]
    )
    const accessibilityState = useMemo(
      () => ({ checked: state.checked, disabled }),
      [state.checked, disabled]
    )
    const trackStyle = useMemo(
      () => [
        styles.track.view,
        disabled
          ? styles.track.disabled
          : state.checked
            ? styles.track.checked
            : styles.track.unchecked,
      ],
      [styles, disabled, state.checked]
    )
    const thumbStyle = useMemo(
      () => [
        styles.thumb.view,
        disabled
          ? styles.thumb.disabled
          : state.checked
            ? styles.thumb.checked
            : styles.thumb.unchecked,
        slide,
      ],
      [styles, disabled, state.checked, slide]
    ) as StyleProp<ViewStyle>
    const labelStyle = useMemo(
      () =>
        (disabled ? styles.label.disabled : undefined) as
          StyleProp<TextStyle> | undefined,
      [styles, disabled]
    )

    const labelNode = label ? <Label style={labelStyle}>{label}</Label> : null

    return (
      <Pressable
        ref={ref}
        nativeID={id}
        testID={testId}
        role="switch"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={accessibilityState}
        disabled={disabled}
        onPress={onPress}
        style={rootStyle}
      >
        {labelPlacement === SwitchLabelPlacement.left && labelNode}
        <View testID="switch-track" style={trackStyle}>
          <Animated.View testID="switch-thumb" style={thumbStyle} />
        </View>
        {labelPlacement !== SwitchLabelPlacement.left && labelNode}
      </Pressable>
    )
  }
)
Switch.displayName = "Switch"
