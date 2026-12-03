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
import type { ProgressBarMarksProps } from "./progressBarMarks.types"

export type ProgressBarMarksRef = HTMLDivElement
type Props = PropsWithChildren<ProgressBarMarksProps>

/**
 * ProgressBarMarks is the row below the track of a progress bar. It holds `ProgressBarMark` children and is hidden from assistive technologies.
 * @param children {ReactNode} `ProgressBarMark` children
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarMarks: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarMarksRef>
> = forwardRef<ProgressBarMarksRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    useProgressBar()
    const classes = useHashClass(clsx("progress-bar-marks", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-hidden="true"
      >
        {children}
      </div>
    )
  }
)
ProgressBarMarks.displayName = "ProgressBarMarks"
