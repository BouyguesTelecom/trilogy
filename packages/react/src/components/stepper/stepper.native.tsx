import {
  Children,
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

import { themedStyles } from "./stepper.styles.native"
import type { StepperProps } from "./stepper.types"
import {
  defaultStepLabel,
  StepperContext,
  type StepperState,
} from "./stepperContext"
import { defaultLabelText, getDisplayedStep } from "./stepperLabelText"
import { getStepElements, withStepPosition } from "./stepperSteps"

export type StepperNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<StepperProps>

const styles = StyleSheet.create({
  root: { alignSelf: "stretch" },
  list: { flexDirection: "row" },
})

/**
 * Stepper shows the progress through a sequence of steps.
 * @param children {ReactNode} Step elements in sequence
 * @param value {number} Position of the active step, from 1; defaults to 1
 * @param stepLabel {(step: number, count: number, status?: StepStatus) => string} Builds the accessible name of a step; defaults to `Step <position> of <count>`, followed by the status when there is one
 * @param getLabelText {(step: number, count: number) => string} Builds the visible step counter; defaults to `Step <step> of <count>`
 * @param accessibilityLabel {string} Accessible name of the step list
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Stepper: ForwardRefExoticComponent<
  Props & RefAttributes<StepperNativeRef>
> = forwardRef<StepperNativeRef, Props>(
  (
    {
      value = 1,
      stepLabel = defaultStepLabel,
      getLabelText = defaultLabelText,
      accessibilityLabel,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const steps = useMemo(() => getStepElements(children), [children])
    const content = useMemo(() => withStepPosition(children), [children])
    const count = steps.length
    const active = steps[value - 1]?.props.children
    const label = useMemo(
      () =>
        Children.map(active, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={themedStyles.default[mode].label}>{child}</Text>
          ) : (
            child
          )
        ),
      [active, mode]
    )
    const state = useMemo<StepperState>(
      () => ({ value, count, stepLabel }),
      [value, count, stepLabel]
    )
    return (
      <StepperContext.Provider value={state}>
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
          {count > 0 && (
            <Text style={themedStyles.default[mode].counter}>
              {getLabelText(getDisplayedStep(value, count), count)}
            </Text>
          )}
          <View style={themedStyles.default[mode].steps}>
            {Children.count(active) > 0 && <View>{label}</View>}
            <View
              role="list"
              accessibilityLabel={accessibilityLabel}
              style={[styles.list, themedStyles.default[mode].list]}
            >
              {content}
            </View>
          </View>
        </View>
      </StepperContext.Provider>
    )
  }
)
Stepper.displayName = "Stepper"
