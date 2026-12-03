import {
  forwardRef,
  useCallback,
  useId,
  useMemo,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PointerEvent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { SliderSize, type SliderProps } from "./slider.types"
import {
  getClosestThumb,
  getKeyTarget,
  getThumbBounds,
  ratioToValue,
  valueToRatio,
} from "./sliderMath"
import { useSlider } from "./useSlider"

const THUMB_SIZE_FALLBACK = 24

/**
 * Slider selects a value, or a range with several thumbs, by dragging or with the keyboard.
 * @param value {number[]} Controls the thumb values, one item per thumb
 * @param defaultValue {number[]} Initial values when uncontrolled; defaults to `[min]`
 * @param onValueChange {(value: number[], event?: InteractionEvent) => void} Reports the values while a thumb moves
 * @param onValueCommit {(value: number[], event?: InteractionEvent) => void} Reports the final values after a drag or key press
 * @param min {number} Lowest value; defaults to 0
 * @param max {number} Highest value; defaults to 100
 * @param step {number} Increment between two values; defaults to 1
 * @param minStepsBetweenThumbs {number} Minimum number of steps between two thumbs; defaults to 0
 * @param size {SliderSize} Track thickness; defaults to `default`
 * @param disabled {boolean} Prevents interaction; defaults to false
 * @param label {string} Visible label that names the slider
 * @param marks {SliderMark[]} Values displayed below the track
 * @param thumbLabels {string[]} Accessible name of each thumb
 * @param getValueText {(value: number, index: number) => string} Spoken text of a thumb value
 * @param accessibilityLabel {string} Accessible name when there is no visible label
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param name {string} Form field name; one hidden input per thumb
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Slider: ForwardRefExoticComponent<
  SliderProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      onValueCommit,
      min = 0,
      max = 100,
      step = 1,
      minStepsBetweenThumbs = 0,
      size = SliderSize.default,
      disabled,
      label,
      marks,
      thumbLabels,
      getValueText,
      accessibilityLabel,
      name,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const scale = useMemo(
      () => ({ min, max, step, minStepsBetweenThumbs }),
      [min, max, step, minStepsBetweenThumbs]
    )
    const { values, setThumb, commit } = useSlider({
      value,
      defaultValue,
      onValueChange,
      onValueCommit,
      ...scale,
    })
    const labelId = useId()
    const control = useRef<HTMLDivElement | null>(null)
    const thumbs = useRef<(HTMLDivElement | null)[]>([])
    const dragging = useRef<number | null>(null)

    const classes = useHashClass(
      clsx("slider", size === SliderSize.small && "slider--small", className)
    )
    const labelClass = useHashClass("slider-label")
    const controlClass = useHashClass("slider-control")
    const trackClass = useHashClass("slider-track")
    const rangeClass = useHashClass("slider-range")
    const thumbClass = useHashClass("slider-thumb")
    const marksClass = useHashClass("slider-marks")
    const markClass = useHashClass("slider-mark")

    const getValueAt = useCallback(
      (clientX: number): number => {
        const rect = control.current?.getBoundingClientRect()
        if (!rect) return min
        const thumb = thumbs.current[0]?.offsetWidth || THUMB_SIZE_FALLBACK
        const track = rect.width - thumb
        return ratioToValue(
          track > 0 ? (clientX - rect.left - thumb / 2) / track : 0,
          scale
        )
      },
      [min, scale]
    )

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
      if (disabled || (event.pointerType === "mouse" && event.button !== 0))
        return
      event.preventDefault()
      const target = getValueAt(event.clientX)
      const index = getClosestThumb(values, target)
      dragging.current = index
      event.currentTarget.setPointerCapture?.(event.pointerId)
      thumbs.current[index]?.focus()
      setThumb(index, target, event)
    }
    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
      if (dragging.current === null) return
      setThumb(dragging.current, getValueAt(event.clientX), event)
    }
    const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
      if (dragging.current === null) return
      dragging.current = null
      event.currentTarget.releasePointerCapture?.(event.pointerId)
      commit(event)
    }
    const handleKeyDown = (
      event: KeyboardEvent<HTMLDivElement>,
      index: number
    ) => {
      if (disabled) return
      const target = getKeyTarget(
        event.key,
        values[index],
        getThumbBounds(values, index, scale),
        scale
      )
      if (target === null) return
      event.preventDefault()
      setThumb(index, target, event)
      commit(event)
    }

    const multiple = values.length > 1
    const baseName = label ?? accessibilityLabel
    const first = valueToRatio(values[0], scale)
    const last = valueToRatio(values[values.length - 1], scale)
    const rangeStyle: CSSProperties = multiple
      ? {
          left: `calc(var(--slider-thumb-size) / 2 + (100% - var(--slider-thumb-size)) * ${first})`,
          width: `calc((100% - var(--slider-thumb-size)) * ${last - first})`,
        }
      : {
          left: 0,
          width: `calc(var(--slider-thumb-size) / 2 + (100% - var(--slider-thumb-size)) * ${last})`,
        }

    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        role="group"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : accessibilityLabel}
        aria-disabled={disabled || undefined}
      >
        {label && (
          <span
            id={labelId}
            className={labelClass}
            onClick={() => thumbs.current[0]?.focus()}
          >
            {label}
          </span>
        )}
        <div
          ref={control}
          className={controlClass}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          <div className={trackClass} />
          <div className={rangeClass} style={rangeStyle} />
          {values.map((current, index) => {
            const { lower, upper } = getThumbBounds(values, index, scale)
            const thumbLabel =
              thumbLabels?.[index] ??
              (multiple && baseName ? `${baseName} ${index + 1}` : undefined)
            return (
              <div
                key={index}
                ref={(node) => {
                  thumbs.current[index] = node
                }}
                className={thumbClass}
                style={{
                  left: `calc((100% - var(--slider-thumb-size)) * ${valueToRatio(current, scale)})`,
                }}
                role="slider"
                tabIndex={disabled ? -1 : 0}
                aria-orientation="horizontal"
                aria-valuemin={lower}
                aria-valuemax={upper}
                aria-valuenow={current}
                aria-valuetext={
                  getValueText?.(current, index) ??
                  marks?.find((mark) => mark.value === current)?.label
                }
                aria-label={thumbLabel}
                aria-labelledby={!thumbLabel && label ? labelId : undefined}
                aria-disabled={disabled || undefined}
                onKeyDown={(event) => handleKeyDown(event, index)}
              />
            )
          })}
        </div>
        {marks && marks.length > 0 && (
          <div className={marksClass} aria-hidden="true">
            {marks.map((mark) => {
              const percent = valueToRatio(mark.value, scale) * 100
              return (
                <span
                  key={mark.value}
                  className={markClass}
                  style={{
                    left: `${percent}%`,
                    transform: `translateX(-${percent}%)`,
                  }}
                >
                  {mark.label ?? mark.value}
                </span>
              )
            })}
          </div>
        )}
        {name &&
          values.map((current, index) => (
            <input key={index} type="hidden" name={name} value={current} />
          ))}
      </div>
    )
  }
)
Slider.displayName = "Slider"
