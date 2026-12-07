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

import { useProgressBar } from "../progressBarContext"
import { provideItemStates } from "../progressBarItemStates"
import { getRatio } from "../progressBarMath"
import { themedStyles } from "./progressBarItems.styles.native"
import type { ProgressBarItemsProps } from "./progressBarItems.types"

export type ProgressBarItemsNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressBarItemsProps>

const styles = StyleSheet.create({
  track: { width: "100%", overflow: "hidden" },
  fill: { flexDirection: "row", height: "100%" },
})

/**
 * ProgressBarItems is the track of a progress bar: it stacks its `ProgressBarItem` children and exposes the bar to assistive technologies as a progress bar.
 * @param children {ReactNode} `ProgressBarItem` children, stacked in the order they are written
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarItems: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarItemsNativeRef>
> = forwardRef<ProgressBarItemsNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    const { labelText, accessibilityLabel, min, max, total, valueText, items } =
      useProgressBar()
    const { mode } = useTrilogyContext()
    const fillWidthStyle = useMemo(
      () => ({ width: `${getRatio(total, { min, max }) * 100}%` }),
      [total, min, max]
    ) as StyleProp<ViewStyle>
    const content = useMemo(
      () => provideItemStates(children, items),
      [children, items]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.track,
          themedStyles.default[mode].track,
          style as StyleProp<ViewStyle>,
        ]}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={labelText || accessibilityLabel}
        accessibilityValue={{ min, max, now: total, text: valueText }}
      >
        <View style={[styles.fill, fillWidthStyle]}>{content}</View>
      </View>
    )
  }
)
ProgressBarItems.displayName = "ProgressBarItems"
