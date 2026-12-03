import {
  forwardRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import {
  useProgressCircle,
  useProgressCircleItem,
} from "../progressCircleContext"
import type { ProgressCircleItemProps } from "./progressCircleItem.types"

export type ProgressCircleItemRef = SVGCircleElement

/**
 * ProgressCircleItem is one arc of a progress circle; several items stack clockwise from the top in the order they are written.
 * @param value {number} Size of the arc on the scale of the circle
 * @param color {TextColor | `${TextColor}`} Arc color; defaults to a color by position
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleItem: ForwardRefExoticComponent<
  ProgressCircleItemProps & RefAttributes<ProgressCircleItemRef>
> = forwardRef<ProgressCircleItemRef, ProgressCircleItemProps>(
  ({ id, testId }, ref) => {
    const { diameter, stroke, radius, circumference } = useProgressCircle()
    const { ratio, start, color } = useProgressCircleItem()
    const classes = useHashClass(
      clsx("progress-circle-item", `progress-circle-item--color-${color}`)
    )
    return (
      <circle
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        cx={diameter / 2}
        cy={diameter / 2}
        r={radius}
        strokeWidth={stroke}
        strokeDasharray={`${ratio * circumference} ${circumference}`}
        strokeDashoffset={-start * circumference}
      />
    )
  }
)
ProgressCircleItem.displayName = "ProgressCircleItem"
