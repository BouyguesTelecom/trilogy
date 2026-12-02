import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import {
  CountdownFormat,
  CountdownSize,
  type CountdownProps,
} from "./countdown.types"
import { useCountdown } from "./countdownTimer"

/**
 * Countdown displays the remaining time until a deadline.
 * @param deadline {Date} Date and time at which the countdown reaches zero
 * @param format {CountdownFormat} Visible units; defaults to `dd-hh-mm-ss`
 * @param size {CountdownSize} Display size; defaults to `default`
 * @param background {BackgroundColors} Optional semantic background override
 * @param label {string} Accessible name of the timer (`role="timer"`, not announced every second); defaults to `Countdown`
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Countdown: ForwardRefExoticComponent<
  CountdownProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, CountdownProps>(
  (
    {
      deadline,
      format = CountdownFormat.DAY_HOUR_MIN_SEC,
      size = CountdownSize.default,
      background,
      label = "Countdown",
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const parts = useCountdown(deadline, format)
    const classes = useHashClass(
      clsx(
        "countdown",
        `countdown--${size}`,
        background && (background === "background" ? "bg" : `bg-${background}`),
        className
      )
    )
    const numberClass = useHashClass("countdown-value")
    const unitClass = useHashClass("countdown-unit")
    return (
      <div
        ref={ref}
        id={id}
        role="timer"
        aria-label={label}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        {parts.map(({ value, label }, i) => (
          <span key={label}>
            {i > 0 && (
              <span className={unitClass} aria-hidden="true">
                :
              </span>
            )}
            <span className={numberClass}>{value}</span>
            <span className={unitClass}>{label}</span>
          </span>
        ))}
      </div>
    )
  }
)
Countdown.displayName = "Countdown"
