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
  type ViewStyle,
} from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { Label } from "../label/label.native"
import { styles, themedStyles } from "./switch.styles.native"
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
 * @param onChange {(checked: boolean, event: InteractionEvent) => void} Called with the next value and the causing event when the user turns the switch on or off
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
      onChange,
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
      onChange,
    })
    const { setChecked } = state
    const { mode, theme } = useTrilogyContext()
    const reducedMotion = useReducedMotion()
    const travel =
      (themedStyles[theme][mode].trackView.width as number) -
      (themedStyles[theme][mode].trackView.padding as number) * 2 -
      (themedStyles[theme][mode].thumbView.width as number)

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
    const accessibilityState = useMemo(
      () => ({ checked: state.checked, disabled }),
      [state.checked, disabled]
    )
    const labelNode = label ? (
      <Label
        style={disabled ? themedStyles[theme][mode].labelDisabled : undefined}
      >
        {label}
      </Label>
    ) : null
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
        style={[
          styles.root,
          themedStyles[theme][mode].rootView,
          fullWidth ? styles.fullWidth : styles.fit,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {labelPlacement === SwitchLabelPlacement.left && labelNode}
        <View
          testID="switch-track"
          style={[
            styles.track,
            themedStyles[theme][mode].trackView,
            disabled
              ? themedStyles[theme][mode].trackDisabled
              : state.checked
                ? themedStyles[theme][mode].trackChecked
                : themedStyles[theme][mode].trackUnchecked,
          ]}
        >
          <Animated.View
            testID="switch-thumb"
            style={
              [
                themedStyles[theme][mode].thumbView,
                disabled
                  ? themedStyles[theme][mode].thumbDisabled
                  : state.checked
                    ? themedStyles[theme][mode].thumbChecked
                    : themedStyles[theme][mode].thumbUnchecked,
                slide,
              ] as StyleProp<ViewStyle>
            }
          />
        </View>
        {labelPlacement !== SwitchLabelPlacement.left && labelNode}
      </Pressable>
    )
  }
)
Switch.displayName = "Switch"
