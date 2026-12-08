import {
  forwardRef,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { getConsumerTheme } from "@/utils/getConsumerTheme.native"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext"

import { styles, themedStyles } from "./countdown.styles.native"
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
    const { mode, theme } = useTrilogyContext()
    const colors = getConsumerTheme(theme).colors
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
          themedStyles[theme][mode].baseView,
          styles.view,
          size === CountdownSize.small
            ? themedStyles[theme][mode].sizeViewSmall
            : themedStyles[theme][mode].sizeViewDefault,
          backgroundStyle,
          style as StyleProp<ViewStyle>,
        ]}
      >
        <Text
          numberOfLines={1}
          style={[
            themedStyles[theme][mode].baseText,
            size === CountdownSize.small
              ? themedStyles[theme][mode].sizeTextSmall
              : themedStyles[theme][mode].sizeTextDefault,
          ]}
        >
          {parts.map(({ value, label }, i) => (
            <Text key={label}>
              {i > 0 && (
                <Text style={themedStyles[theme][mode].baseUnit}>:</Text>
              )}
              {value}
              <Text style={themedStyles[theme][mode].baseUnit}>{label}</Text>
            </Text>
          ))}
        </Text>
      </View>
    )
  }
)
Countdown.displayName = "Countdown"
