import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"

import { useProgressBarItem } from "../progressBarContext"
import { useProgressBarItemStyles } from "./progressBarItem.styles.native"
import type { ProgressBarItemProps } from "./progressBarItem.types"

export type ProgressBarItemNativeRef = ComponentRef<typeof View>

/**
 * ProgressBarItem is one segment of a progress bar; several items stack in the order they are written.
 * @param value {number} Size of the segment on the scale of the bar
 * @param color {TextColor | `${TextColor}`} Segment color; defaults to a color by position
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarItem: ForwardRefExoticComponent<
  ProgressBarItemProps & RefAttributes<ProgressBarItemNativeRef>
> = forwardRef<ProgressBarItemNativeRef, ProgressBarItemProps>(
  ({ id, testId, style }, ref) => {
    const { ratio, color } = useProgressBarItem()
    const styles = useProgressBarItemStyles()
    const itemStyle = useMemo(
      () => [
        styles.base.view,
        styles.colors[color as keyof typeof styles.colors],
        { flexGrow: ratio },
        style as StyleProp<ViewStyle>,
      ],
      [styles, color, ratio, style]
    )
    return <View ref={ref} nativeID={id} testID={testId} style={itemStyle} />
  }
)
ProgressBarItem.displayName = "ProgressBarItem"
