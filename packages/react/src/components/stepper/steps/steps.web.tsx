import {
  Children,
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useStepper } from "../stepperContext"
import { getStepElements, withStepPosition } from "../stepperSteps"
import type { StepsProps } from "./steps.types"

export type StepsRef = HTMLDivElement
type Props = PropsWithChildren<StepsProps>

/**
 * Steps wraps the `Step` of a stepper as a row of bars, and shows the children of the active `Step`, its label, above them.
 * @param children {ReactNode} `Step` children
 * @param accessibilityLabel {string} Accessible name of the list of steps
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Steps: ForwardRefExoticComponent<Props & RefAttributes<StepsRef>> =
  forwardRef<StepsRef, Props>(
    ({ accessibilityLabel, id, testId, className, style, children }, ref) => {
      const { value } = useStepper()
      const steps = useMemo(() => getStepElements(children), [children])
      const content = useMemo(() => withStepPosition(children), [children])
      const label = steps[value - 1]?.props.children
      const classes = useHashClass(clsx("steps", className))
      const labelClass = useHashClass("steps-label")
      const listClass = useHashClass("steps-list")

      return (
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {Children.count(label) > 0 && (
            <div className={labelClass}>{label}</div>
          )}
          <ol className={listClass} aria-label={accessibilityLabel}>
            {content}
          </ol>
        </div>
      )
    }
  )
Steps.displayName = "Steps"
