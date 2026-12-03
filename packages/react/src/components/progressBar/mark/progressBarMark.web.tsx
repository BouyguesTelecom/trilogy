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
import { getRatio } from "../progressBarMath"
import type { ProgressBarMarkProps } from "./progressBarMark.types"

export type ProgressBarMarkRef = HTMLSpanElement
type Props = PropsWithChildren<ProgressBarMarkProps>

/**
 * ProgressBarMark is one mark below the track of a progress bar, placed at a value of the scale.
 * @param value {number} Value on the scale where the mark is displayed
 * @param children {ReactNode} Mark content; defaults to the value
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarMark: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarMarkRef>
> = forwardRef<ProgressBarMarkRef, Props>(
  ({ value, id, testId, className, style, children }, ref) => {
    const { min, max } = useProgressBar()
    const classes = useHashClass(clsx("progress-bar-mark", className))
    const percent = getRatio(value, { min, max }) * 100
    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={{
          left: `${percent}%`,
          transform: `translateX(-${percent}%)`,
          ...(style as CSSProperties),
        }}
      >
        {children ?? value}
      </span>
    )
  }
)
ProgressBarMark.displayName = "ProgressBarMark"
