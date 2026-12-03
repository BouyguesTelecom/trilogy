import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useProgressCircle } from "../progressCircleContext"
import type { ProgressCircleValueProps } from "./progressCircleValue.types"

export type ProgressCircleValueRef = HTMLSpanElement
type Props = PropsWithChildren<ProgressCircleValueProps>

/**
 * ProgressCircleValue shows the current value of a progress circle in its center.
 * @param children {ReactNode} Replaces the current value; defaults to the value of the circle, formatted by `getValueText`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleValue: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleValueRef>
> = forwardRef<ProgressCircleValueRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const { text } = useProgressCircle()
    const classes = useHashClass(clsx("progress-circle-value", className))
    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children ?? text}
      </span>
    )
  }
)
ProgressCircleValue.displayName = "ProgressCircleValue"
