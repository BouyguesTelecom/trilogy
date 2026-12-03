import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useProgressBar } from "../progressBarContext"
import type { ProgressBarValueProps } from "./progressBarValue.types"

export type ProgressBarValueRef = HTMLSpanElement
type Props = PropsWithChildren<ProgressBarValueProps>

/**
 * ProgressBarValue shows the current value of a progress bar at the top right; the progress bar already announces it, so it is hidden from assistive technologies.
 * @param children {ReactNode} Replaces the current value; defaults to the value of the bar, formatted by `getValueText`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarValue: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarValueRef>
> = forwardRef<ProgressBarValueRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const { text } = useProgressBar()
    const classes = useHashClass(clsx("progress-bar-value", className))
    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-hidden="true"
      >
        {children ?? text}
      </span>
    )
  }
)
ProgressBarValue.displayName = "ProgressBarValue"
