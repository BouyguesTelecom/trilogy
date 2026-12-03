import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useProgressBarItem } from "../progressBarContext"
import type { ProgressBarItemProps } from "./progressBarItem.types"

export type ProgressBarItemRef = HTMLSpanElement

/**
 * ProgressBarItem is one segment of a progress bar; several items stack in the order they are written.
 * @param value {number} Size of the segment on the scale of the bar
 * @param color {TextColor | `${TextColor}`} Segment color; defaults to a color by position
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarItem: ForwardRefExoticComponent<
  ProgressBarItemProps & RefAttributes<ProgressBarItemRef>
> = forwardRef<ProgressBarItemRef, ProgressBarItemProps>(
  ({ id, testId, className, style }, ref) => {
    const { ratio, color } = useProgressBarItem()
    const classes = useHashClass(
      clsx("progress-bar-item", `progress-bar-item--color-${color}`, className)
    )
    return (
      <span
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={{ flexGrow: ratio, ...(style as CSSProperties) }}
      />
    )
  }
)
ProgressBarItem.displayName = "ProgressBarItem"
