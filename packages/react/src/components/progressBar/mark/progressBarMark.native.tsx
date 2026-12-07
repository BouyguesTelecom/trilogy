import {
  forwardRef,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useProgressBar } from "../progressBarContext"
import { getRatio } from "../progressBarMath"
import { themedStyles } from "./progressBarMark.styles.native"
import type { ProgressBarMarkProps } from "./progressBarMark.types"

export type ProgressBarMarkNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressBarMarkProps>

const styles = StyleSheet.create({ mark: { position: "absolute", top: 0 } })

/**
 * ProgressBarMark is one mark below the track of a progress bar, placed at a value of the scale.
 * @param value {number} Value on the scale where the mark is displayed
 * @param children {ReactNode} Mark content; defaults to the value
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarMark: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarMarkNativeRef>
> = forwardRef<ProgressBarMarkNativeRef, Props>(
  ({ value, id, testId, style, children }, ref) => {
    const { min, max } = useProgressBar()
    const { mode } = useTrilogyContext()
    const [width, setWidth] = useState(0)
    const ratio = getRatio(value, { min, max })
    const positionStyle = useMemo<ViewStyle>(
      () => ({
        left: `${ratio * 100}%`,
        transform: [{ translateX: -ratio * width }],
      }),
      [ratio, width]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[styles.mark, positionStyle, style as StyleProp<ViewStyle>]}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      >
        <Text style={themedStyles.default[mode].text} numberOfLines={1}>
          {children ?? value}
        </Text>
      </View>
    )
  }
)
ProgressBarMark.displayName = "ProgressBarMark"
