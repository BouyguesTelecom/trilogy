import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { themedStyles } from "./progressBar.styles.native"
import type { ProgressBarProps } from "./progressBar.types"
import {
  getChildrenText,
  prepareProgressBarChildren,
} from "./progressBarChildren"
import { ProgressBarContext, type ProgressBarState } from "./progressBarContext"
import { getSegmentColor, getSegments, getTotal } from "./progressBarMath"

export type ProgressBarNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressBarProps>

const styles = StyleSheet.create({
  root: {
    alignSelf: "stretch",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
})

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
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBar: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarNativeRef>
> = forwardRef<ProgressBarNativeRef, Props>(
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
      style,
      children,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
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
        labelId: "",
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
    }, [prepared, accessibilityLabel, min, max, getValueText])
    return (
      <ProgressBarContext.Provider value={state}>
        <View
          ref={ref}
          nativeID={id}
          testID={testId}
          style={[
            themedStyles.default[mode].root,
            styles.root,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {prepared.children}
        </View>
      </ProgressBarContext.Provider>
    )
  }
)
ProgressBar.displayName = "ProgressBar"
