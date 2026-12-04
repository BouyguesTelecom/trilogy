import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useStepperStyles } from "./stepper.styles.native"
import type { StepperProps } from "./stepper.types"
import {
  defaultStepLabel,
  StepperContext,
  type StepperState,
} from "./stepperContext"
import { getStepCount } from "./stepperCount"

export type StepperNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<StepperProps>

/**
 * Stepper shows the progress through a sequence of steps. Compose it with a `StepperLabel`, which writes the active step, and `Steps`, which wraps the `Step`.
 * @param children {ReactNode} A `StepperLabel` and `Steps`
 * @param value {number} Position of the active step, from 1; defaults to 1
 * @param stepLabel {(step: number, count: number, status?: StepStatus) => string} Builds the accessible name of a step; defaults to `Step <position> of <count>`, followed by the status when there is one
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
    { value = 1, stepLabel = defaultStepLabel, id, testId, style, children },
    ref
  ) => {
    const styles = useStepperStyles()
    const count = useMemo(() => getStepCount(children), [children])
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
          {children}
        </View>
      </StepperContext.Provider>
    )
  }
)
Stepper.displayName = "Stepper"
