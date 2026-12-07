import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { View, type StyleProp, type ViewStyle } from "react-native"
import Svg, { Circle, G } from "react-native-svg"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useProgressCircle } from "../progressCircleContext"
import { provideItemStates } from "../progressCircleItemStates"
import { themedStyles } from "./progressCircleItems.styles.native"
import type { ProgressCircleItemsProps } from "./progressCircleItems.types"

export type ProgressCircleItemsNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressCircleItemsProps>

/**
 * ProgressCircleItems is the ring of a progress circle: it draws the track, stacks its `ProgressCircleItem` children and exposes the circle to assistive technologies as a progress bar.
 * @param children {ReactNode} `ProgressCircleItem` children, stacked clockwise from the top in the order they are written
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleItems: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressCircleItemsNativeRef>
> = forwardRef<ProgressCircleItemsNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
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
    const { mode } = useTrilogyContext()
    const center = diameter / 2
    const dimensions = useMemo(
      () => ({ width: diameter, height: diameter }),
      [diameter]
    )
    const content = useMemo(
      () => provideItemStates(children, items),
      [children, items]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[dimensions, style as StyleProp<ViewStyle>]}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ min, max, now: total, text: valueText }}
      >
        <Svg
          width={diameter}
          height={diameter}
          viewBox={`0 0 ${diameter} ${diameter}`}
        >
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={themedStyles.default[mode].track.color as string}
            strokeWidth={stroke}
            fill="none"
          />
          <G rotation={-90} origin={`${center}, ${center}`}>
            {content}
          </G>
        </Svg>
      </View>
    )
  }
)
ProgressCircleItems.displayName = "ProgressCircleItems"
