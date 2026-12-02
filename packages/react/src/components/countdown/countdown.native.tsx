import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useCountdownStyles } from "./countdown.styles.native"
import {
  CountdownFormat,
  CountdownSize,
  type CountdownProps,
} from "./countdown.types"
import { useCountdown } from "./countdownTimer"

export type CountdownNativeRef = ComponentRef<typeof View>
/**
 * Countdown displays the remaining time until a deadline.
 * @param deadline {Date} Date and time at which the countdown reaches zero
 * @param format {CountdownFormat} Visible units; defaults to `dd-hh-mm-ss`
 * @param size {CountdownSize} Display size; defaults to `default`
 * @param background {BackgroundColors} Optional semantic background override
 * @param label {string} Accessible name of the timer (`accessibilityRole="timer"`); the remaining time is its accessibility value; defaults to `Countdown`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Countdown: ForwardRefExoticComponent<
  CountdownProps & RefAttributes<CountdownNativeRef>
> = forwardRef<CountdownNativeRef, CountdownProps>(
  (
    {
      deadline,
      format = CountdownFormat.DAY_HOUR_MIN_SEC,
      size = CountdownSize.default,
      background,
      label = "Countdown",
      id,
      testId,
      style,
    },
    ref
  ) => {
    const parts = useCountdown(deadline, format)
    const styles = useCountdownStyles()
    const { colors, mode } = useTrilogyContext()
    const backgroundColor = background
      ? colors[mode][getBackgroundThemeKey(background)]
      : undefined
    const backgroundStyle = useMemo(
      () => (backgroundColor === undefined ? undefined : { backgroundColor }),
      [backgroundColor]
    )
    const accessibilityValue = useMemo(
      () => ({
        text: parts.map(({ value, label: unit }) => value + unit).join(" "),
      }),
      [parts]
    )
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        accessible
        accessibilityRole="timer"
        accessibilityLabel={label}
        accessibilityValue={accessibilityValue}
        style={[
          styles.base.view,
          styles.sizeView[size],
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        <Text
          numberOfLines={1}
          style={[styles.base.text, styles.sizeText[size]]}
        >
          {parts.map(({ value, label }, i) => (
            <Text key={label}>
              {i > 0 && <Text style={styles.base.unit}>:</Text>}
              {value}
              <Text style={styles.base.unit}>{label}</Text>
            </Text>
          ))}
        </Text>
      </View>
    )
  }
)
Countdown.displayName = "Countdown"
