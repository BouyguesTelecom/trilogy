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
import type { ProgressBarLabelProps } from "./progressBarLabel.types"

export type ProgressBarLabelRef = HTMLSpanElement
type Props = PropsWithChildren<ProgressBarLabelProps>

/**
 * ProgressBarLabel is the visible label at the top left of a progress bar; it names the progress bar.
 * @param children {ReactNode} Label content
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarLabel: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarLabelRef>
> = forwardRef<ProgressBarLabelRef, Props>(
  ({ testId, className, style, children }, ref) => {
    const { labelId } = useProgressBar()
    const classes = useHashClass(clsx("progress-bar-label", className))
    return (
      <span
        ref={ref}
        id={labelId}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </span>
    )
  }
)
ProgressBarLabel.displayName = "ProgressBarLabel"
