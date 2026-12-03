import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ProgressCircleLabelProps } from "./progressCircleLabel.types"

export type ProgressCircleLabelRef = HTMLSpanElement
type Props = PropsWithChildren<ProgressCircleLabelProps>

/**
 * ProgressCircleLabel shows a secondary text under the value in the center of a progress circle.
 * @param children {ReactNode} Label content, for example the maximum with its unit
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleLabel: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleLabelRef>
> = forwardRef<ProgressCircleLabelRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const classes = useHashClass(clsx("progress-circle-label", className))
    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {children}
      </span>
    )
  }
)
ProgressCircleLabel.displayName = "ProgressCircleLabel"
