import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import {
  getSegmentColor,
  getSegments,
  getTotal,
} from "../progressBar/progressBarMath"
import { useProgressCircleStyles } from "./progressCircle.styles.native"
import {
  ProgressCircleSize,
  type ProgressCircleProps,
} from "./progressCircle.types"
import { prepareProgressCircleChildren } from "./progressCircleChildren"
import {
  ProgressCircleContext,
  type ProgressCircleState,
} from "./progressCircleContext"
import { getGeometry } from "./progressCircleSizes"

export type ProgressCircleNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressCircleProps>

/**
 * ProgressCircle shows how far a task has progressed as a ring, or a distribution with several stacked arcs. Compose it with `ProgressCircleItems`, `ProgressCircleContent`, `ProgressCircleValue` and `ProgressCircleLabel` placed directly inside it.
 * @param children {ReactNode} `ProgressCircleItems` and `ProgressCircleContent` children
 * @param value {number} Shorthand for a single arc, without `ProgressCircleItems`
 * @param min {number} Lowest value of the scale; defaults to 0
 * @param max {number} Highest value of the scale; defaults to 100
 * @param size {ProgressCircleSize | `${ProgressCircleSize}`} Diameter: `small`, `default` or `large`; defaults to `default`
 * @param color {TextColor | `${TextColor}`} Color of the `value` shorthand; defaults to `primary`
 * @param getValueText {(value: number, max: number) => string} Displayed and spoken text of the current value
 * @param accessibilityLabel {string} Accessible name of the progress circle
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircle: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleNativeRef>
> = forwardRef<ProgressCircleNativeRef, Props>(
  (
    {
      value,
      min = 0,
      max = 100,
      size = ProgressCircleSize.default,
      color,
      getValueText,
      accessibilityLabel,
      id,
      testId,
      style,
      children,
    },
    ref
  ) => {
    const styles = useProgressCircleStyles()
    const prepared = useMemo(
      () => prepareProgressCircleChildren(children, value, color),
      [children, value, color]
    )
    const state = useMemo<ProgressCircleState>(() => {
      const scale = { min, max }
      const values = prepared.entries.map((entry) => entry.value)
      const total = getTotal(values, scale)
      const valueText = getValueText?.(total, max)
      let start = 0
      return {
        ...getGeometry(size),
        size,
        accessibilityLabel,
        min,
        max,
        total,
        valueText,
        text: valueText ?? total,
        items: getSegments(values, scale).map(({ ratio }, index) => {
          const item = {
            ratio,
            start,
            color: getSegmentColor(prepared.entries[index].color, index),
          }
          start += ratio
          return item
        }),
      }
    }, [prepared, size, accessibilityLabel, min, max, getValueText])
    const rootStyle = useMemo(
      () => [
        styles.root.view,
        { width: state.diameter, height: state.diameter },
        style as StyleProp<ViewStyle>,
      ],
      [styles, state.diameter, style]
    )

    return (
      <ProgressCircleContext.Provider value={state}>
        <View ref={ref} nativeID={id} testID={testId} style={rootStyle}>
          {prepared.children}
        </View>
      </ProgressCircleContext.Provider>
    )
  }
)
ProgressCircle.displayName = "ProgressCircle"
