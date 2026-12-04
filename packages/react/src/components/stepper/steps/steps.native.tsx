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

import { useStepper } from "../stepperContext"
import { getStepElements, withStepPosition } from "../stepperSteps"
import { useStepsStyles } from "./steps.styles.native"
import type { StepsProps } from "./steps.types"

export type StepsNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<StepsProps>

/**
 * Steps wraps the `Step` of a stepper as a row of bars, and shows the children of the active `Step`, its label, above them.
 * @param children {ReactNode} `Step` children
 * @param accessibilityLabel {string} Accessible name of the list of steps
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Steps: ForwardRefExoticComponent<
  Props & RefAttributes<StepsNativeRef>
> = forwardRef<StepsNativeRef, Props>(
  ({ accessibilityLabel, id, testId, style, children }, ref) => {
    const { value } = useStepper()
    const styles = useStepsStyles()
    const steps = useMemo(() => getStepElements(children), [children])
    const content = useMemo(() => withStepPosition(children), [children])
    const active = steps[value - 1]?.props.children
    // Texts take the style of the label; other elements are kept as they are.
    const label = useMemo(
      () =>
        Children.map(active, (child) =>
          typeof child === "string" || typeof child === "number" ? (
            <Text style={styles.label.text}>{child}</Text>
          ) : (
            child
          )
        ),
      [active, styles]
    )
    const rootStyle = useMemo(
      () => [styles.root.view, style as StyleProp<ViewStyle>],
      [styles, style]
    )

    return (
      <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
        {Children.count(active) > 0 && <View>{label}</View>}
        <View
          role="list"
          accessibilityLabel={accessibilityLabel}
          style={styles.list.view}
        >
          {content}
        </View>
      </View>
    )
  }
)
Steps.displayName = "Steps"
