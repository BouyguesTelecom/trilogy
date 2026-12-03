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
import type { ProgressCircleContentProps } from "./progressCircleContent.types"

export type ProgressCircleContentRef = HTMLDivElement
type Props = PropsWithChildren<ProgressCircleContentProps>

/**
 * ProgressCircleContent is the centered area of a progress circle. It holds the value and the label, and is hidden from assistive technologies because the circle already announces its value.
 * @param children {ReactNode} Content of the center, usually `ProgressCircleValue` and `ProgressCircleLabel`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleContent: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleContentRef>
> = forwardRef<ProgressCircleContentRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    useProgressCircle()
    const classes = useHashClass(clsx("progress-circle-content", className))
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
ProgressCircleContent.displayName = "ProgressCircleContent"
