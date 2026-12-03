import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useProgressCircle } from "../progressCircleContext"
import { provideItemStates } from "../progressCircleItemStates"
import type { ProgressCircleItemsProps } from "./progressCircleItems.types"

export type ProgressCircleItemsRef = SVGSVGElement
type Props = PropsWithChildren<ProgressCircleItemsProps>

/**
 * ProgressCircleItems is the ring of a progress circle: it draws the track, stacks its `ProgressCircleItem` children and exposes the circle to assistive technologies as a progress bar.
 * @param children {ReactNode} `ProgressCircleItem` children, stacked clockwise from the top in the order they are written
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleItems: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleItemsRef>
> = forwardRef<ProgressCircleItemsRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const {
      diameter,
      stroke,
      radius,
      accessibilityLabel,
      min,
      max,
      total,
      valueText,
      items,
    } = useProgressCircle()
    const classes = useHashClass(clsx("progress-circle-ring", className))
    const trackClass = useHashClass("progress-circle-track")
    const center = diameter / 2
    const content = useMemo(
      () => provideItemStates(children, items),
      [children, items]
    )
    return (
      <svg
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        width={diameter}
        height={diameter}
        viewBox={`0 0 ${diameter} ${diameter}`}
        role="progressbar"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={total}
        aria-valuetext={valueText}
        aria-label={accessibilityLabel}
      >
        <circle
          className={trackClass}
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={stroke}
        />
        <g transform={`rotate(-90 ${center} ${center})`}>{content}</g>
      </svg>
    )
  }
)
ProgressCircleItems.displayName = "ProgressCircleItems"
