import {
  forwardRef,
  useEffect,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useStepper, useStepPosition } from "../stepperContext"
import { themedStyles } from "./step.styles.native"
import type { StepProps, StepStatus } from "./step.types"

export type StepNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<StepProps>

const FILL_DURATION = 400

const styles = StyleSheet.create({
  step: { flex: 1, overflow: "hidden" },
  fill: { position: "absolute", top: 0, bottom: 0, left: 0 },
})

/**
 * Step is one bar of a stepper. It fills with dark blue when it is the active step or comes before it, or with the color of its `status`. Its children are shown by `Stepper` above the bars while it is the active step, as the label of the step.
 * @param children {ReactNode} Label of the step, shown above the bars while this step is the active one; a text is styled as the label
 * @param status {StepStatus | `${StepStatus}`} Colors the step with a status color; unset by default
 * @param accessibilityLabel {string} Accessible name of the step; defaults to the `stepLabel` of the stepper
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Step: ForwardRefExoticComponent<
  Props & RefAttributes<StepNativeRef>
> = forwardRef<StepNativeRef, Props>(
  ({ status, accessibilityLabel, id, testId, style }, ref) => {
    const { value, count, stepLabel } = useStepper()
    const position = useStepPosition()
    const { mode } = useTrilogyContext()
    const reducedMotion = useReducedMotion()
    const reached = position <= value
    const filled = reached || !!status

    // Only the active step starts empty and fills, also when it is mounted; the steps before it are already full.
    const progress = useSharedValue(
      filled && (reducedMotion || position !== value) ? 1 : 0
    )
    useEffect(() => {
      const target = filled ? 1 : 0
      // Only filling is animated: a bar that is no longer reached empties at once.
      progress.set(
        reducedMotion || target === 0
          ? target
          : withTiming(target, { duration: FILL_DURATION })
      )
    }, [filled, progress, reducedMotion])
    const fillAnimated = useAnimatedStyle(() => ({
      width: `${progress.get() * 100}%`,
    }))

    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        role="listitem"
        accessible
        accessibilityLabel={
          accessibilityLabel ?? stepLabel(position, count, status)
        }
        accessibilityState={{ selected: position === value }}
        style={[
          styles.step,
          themedStyles.default[mode].step,
          style as StyleProp<ViewStyle>,
        ]}
      >
        <Animated.View
          testID="step-fill"
          style={[
            styles.fill,
            status
              ? themedStyles.default[mode][status]
              : themedStyles.default[mode].fill,
            fillAnimated,
          ]}
        />
      </View>
    )
  }
)
Step.displayName = "Step"
