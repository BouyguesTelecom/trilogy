import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { useStepper } from "../stepperContext"
import { useStepperLabelStyles } from "./stepperLabel.styles.native"
import type { StepperLabelProps } from "./stepperLabel.types"
import { defaultLabelText, getDisplayedStep } from "./stepperLabelText"

export type StepperLabelNativeRef = ComponentRef<typeof Text>

/**
 * StepperLabel writes the active step and the number of steps above the steps, for example "Step 2 of 4". The text is built by the component, so the consumer never writes it.
 * @param getLabelText {(step: number, count: number) => string} Builds the text from the active step and the number of steps; defaults to `Step <step> of <count>`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const StepperLabel: ForwardRefExoticComponent<
  StepperLabelProps & RefAttributes<StepperLabelNativeRef>
> = forwardRef<StepperLabelNativeRef, StepperLabelProps>(
  ({ getLabelText = defaultLabelText, id, testId, style }, ref) => {
    const { value, count } = useStepper()
    const styles = useStepperLabelStyles()
    const textStyle = useMemo(
      () => [styles.text.view, style as StyleProp<TextStyle>],
      [styles, style]
    )
    if (count < 1) return null

    return (
      <Text ref={ref} nativeID={id} testID={testId} style={textStyle}>
        {getLabelText(getDisplayedStep(value, count), count)}
      </Text>
    )
  }
)
StepperLabel.displayName = "StepperLabel"
