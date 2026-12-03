import {
  forwardRef,
  useId,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ProgressBarProps } from "./progressBar.types"
import {
  getChildrenText,
  prepareProgressBarChildren,
} from "./progressBarChildren"
import { ProgressBarContext, type ProgressBarState } from "./progressBarContext"
import { getSegmentColor, getSegments, getTotal } from "./progressBarMath"

type Props = PropsWithChildren<ProgressBarProps>

/**
 * ProgressBar shows how far a task has progressed, or a distribution with several stacked segments. Compose it with `ProgressBarLabel`, `ProgressBarValue`, `ProgressBarItems` and `ProgressBarMarks` placed directly inside it.
 * @param children {ReactNode} `ProgressBarLabel`, `ProgressBarValue`, `ProgressBarItems` and `ProgressBarMarks` children
 * @param value {number} Shorthand for a single segment, without `ProgressBarItems`
 * @param min {number} Lowest value of the scale; defaults to 0
 * @param max {number} Highest value of the scale; defaults to 100
 * @param color {TextColor | `${TextColor}`} Color of the `value` shorthand; defaults to `primary`
 * @param getValueText {(value: number, max: number) => string} Displayed and spoken text of the current value
 * @param accessibilityLabel {string} Accessible name when there is no `ProgressBarLabel`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBar: ForwardRefExoticComponent<
  Props & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, Props>(
  (
    {
      value,
      min = 0,
      max = 100,
      color,
      getValueText,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const labelId = useId()
    const prepared = useMemo(
      () => prepareProgressBarChildren(children, value, color),
      [children, value, color]
    )
    const state = useMemo<ProgressBarState>(() => {
      const scale = { min, max }
      const values = prepared.entries.map((entry) => entry.value)
      const total = getTotal(values, scale)
      const valueText = getValueText?.(total, max)
      const segments = getSegments(values, scale)
      return {
        labelId,
        hasLabel: Boolean(prepared.label),
        labelText: prepared.label
          ? getChildrenText(prepared.label.props.children)
          : "",
        accessibilityLabel,
        min,
        max,
        total,
        valueText,
        text: valueText ?? total,
        items: prepared.entries.map((entry, index) => ({
          ratio: segments[index].ratio,
          color: getSegmentColor(entry.color, index),
        })),
      }
    }, [prepared, labelId, accessibilityLabel, min, max, getValueText])

    const classes = useHashClass(clsx("progress-bar", className))

    return (
      <ProgressBarContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {prepared.children}
        </div>
      </ProgressBarContext.Provider>
    )
  }
)
ProgressBar.displayName = "ProgressBar"
