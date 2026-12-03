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

import { useProgressBar } from "../progressBarContext"
import { provideItemStates } from "../progressBarItemStates"
import { getRatio } from "../progressBarMath"
import type { ProgressBarItemsProps } from "./progressBarItems.types"

export type ProgressBarItemsRef = HTMLDivElement
type Props = PropsWithChildren<ProgressBarItemsProps>

/**
 * ProgressBarItems is the track of a progress bar: it stacks its `ProgressBarItem` children and exposes the bar to assistive technologies as a progress bar.
 * @param children {ReactNode} `ProgressBarItem` children, stacked in the order they are written
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarItems: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarItemsRef>
> = forwardRef<ProgressBarItemsRef, Props>(
  ({ id, testId, className, style, children }, ref) => {
    const {
      labelId,
      hasLabel,
      accessibilityLabel,
      min,
      max,
      total,
      valueText,
      items,
    } = useProgressBar()
    const classes = useHashClass(clsx("progress-bar-track", className))
    const fillClass = useHashClass("progress-bar-fill")
    const content = useMemo(
      () => provideItemStates(children, items),
      [children, items]
    )
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="progressbar"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={total}
        aria-valuetext={valueText}
        aria-labelledby={hasLabel ? labelId : undefined}
        aria-label={hasLabel ? undefined : accessibilityLabel}
      >
        <div
          className={fillClass}
          style={{ width: `${getRatio(total, { min, max }) * 100}%` }}
        >
          {content}
        </div>
      </div>
    )
  }
)
ProgressBarItems.displayName = "ProgressBarItems"
