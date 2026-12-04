import {
  Children,
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useStepperStyles } from "./stepper.styles.native"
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
    const styles = useStepperStyles()
    const steps = useMemo(() => getStepElements(children), [children])
    const content = useMemo(() => withStepPosition(children), [children])
    const count = steps.length
    const active = steps[value - 1]?.props.children
    const label = useMemo(
      () =>
        Children.map(active, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={styles.label.text}>{child}</Text>
          ) : (
            child
          )
        ),
      [active, styles.label.text]
    )
    const state = useMemo<StepperState>(
      () => ({ value, count, stepLabel }),
      [value, count, stepLabel]
    )
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<ViewStyle>],
      [styles, style]
    )

    return (
      <StepperContext.Provider value={state}>
        <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
          {count > 0 && (
            <Text style={styles.counter.text}>
              {getLabelText(getDisplayedStep(value, count), count)}
            </Text>
          )}
          <View style={styles.steps.view}>
            {Children.count(active) > 0 && <View>{label}</View>}
            <View
              role="list"
              accessibilityLabel={accessibilityLabel}
              style={styles.list.view}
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
