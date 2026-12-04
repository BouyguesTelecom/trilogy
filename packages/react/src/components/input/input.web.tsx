import {
  forwardRef,
  useCallback,
  useId,
  useMemo,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { Label } from "../label/label.web"
import { Text } from "../text/text.web"
import { InputStatus, InputType, type InputProps } from "./input.types"
import { getFormattedCaret } from "./inputFormat"
import { InputProgressBar } from "./progressBar/inputProgressBar.web"
import { InputRule } from "./rule/inputRule.web"
import { InputRules } from "./rules/inputRules.web"
import { InputSecurity } from "./security/inputSecurity.web"

export type InputRef = HTMLInputElement

/**
 * Input is a single-line text control with optional leading or trailing content.
 * @param addOnStart {ReactNode} Content placed before the input; interactive content needs its own accessible name
 * @param addOnEnd {ReactNode} Content placed after the input; interactive content needs its own accessible name
 * @param securityGauge {boolean} Shows the password-strength gauge when `type` is `password`
 * @param securityRules {InputSecurityRule[]} Requirements evaluated against the current value when `securityGauge` is enabled
 * @param label {ReactNode} Visible label linked to the input; optional
 * @param sample {string} Example or supplementary text below the label
 * @param help {string | ReactNode} Help below the input; string content follows the input status color
 * @param type {InputType | `${InputType}`} Input purpose: `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date` or `datetime-local`; defaults to `text`
 * @param status {InputStatus | `${InputStatus}`} Validation status; unset by default
 * @param value {string} Controlled value
 * @param defaultValue {string} Initial uncontrolled value
 * @param onChange {(value: string, event: InteractionEvent) => void} Reports the new value and original change event; use this name with form libraries
 * @param placeholder {string} Empty-field hint
 * @param disabled {boolean} Prevents interaction
 * @param readOnly {boolean} Prevents editing
 * @param required {boolean} Marks the field required; with a `label`, a ` *` in the accent color follows it
 * @param maxLength {number} Maximum character count
 * @param autoComplete {string} Autofill hint
 * @param autoCapitalize {InputAutoCapitalize | `${InputAutoCapitalize}`} Automatic capitalization: `none`, `sentences`, `words` or `characters`; `none` for `email` and `password` by default
 * @param enterKeyHint {InputEnterKeyHint | `${InputEnterKeyHint}`} Label of the action key of the keyboard: `enter`, `done`, `go`, `next`, `previous`, `search` or `send`
 * @param autoFocus {boolean} Focuses the input when it is first shown
 * @param formatPattern {(value: string) => string} Formats the text on every change and the shown `value` and `defaultValue`; the caret keeps the number of letters and digits before it
 * @param onSubmit {(value: string, event: InteractionEvent) => void} Called with the text and the event when the Enter key is pressed
 * @param onFocus {(event: InteractionEvent) => void} Focus event
 * @param onBlur {(event: InteractionEvent) => void} Blur event
 * @param onKeyUp {(key: string, event: InteractionEvent) => void} Called with the key and the event when a key is released
 * @param onKeyPress {(key: string, event: InteractionEvent) => void} Called with the key and the event when a key is pressed; relies on the deprecated `keypress` event
 * @param onMouseEnter {(event: InteractionEvent) => void} Called when the pointer enters the input
 * @param onMouseLeave {(event: InteractionEvent) => void} Called when the pointer leaves the input
 * @param accessibilityLabel {string} Accessible name when no visible label is associated
 * @param id {string} Element identifier; generated when a `label` is set and no `id` is given
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Consumer style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param name {string} Form field name
 * @param min {number | string} Lowest value of a `number` or `date` input
 * @param max {number | string} Highest value of a `number` or `date` input
 * @param step {number | string} Increment for a `number` input
 * @param describedBy {string} IDs of descriptions and errors
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityHint {string} Accessible description
 */
export const Input: ForwardRefExoticComponent<
  InputProps & RefAttributes<InputRef>
> = forwardRef<InputRef, InputProps>(
  (
    {
      label,
      addOnStart,
      addOnEnd,
      securityGauge,
      securityRules,
      sample,
      help,
      type = InputType.text,
      status,
      value,
      defaultValue,
      onChange,
      placeholder,
      disabled,
      readOnly,
      required,
      maxLength,
      name,
      describedBy,
      autoComplete,
      autoCapitalize,
      enterKeyHint,
      autoFocus,
      min,
      max,
      step,
      formatPattern,
      onSubmit,
      onFocus,
      onBlur,
      onKeyUp,
      onKeyPress,
      onMouseEnter,
      onMouseLeave,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const sampleId = useId()
    const helpId = useId()
    const [internalValue, setInternalValue] = useState(
      formatPattern ? formatPattern(defaultValue ?? "") : (defaultValue ?? "")
    )
    const classes = useHashClass(clsx("input", className))
    const controlClasses = useHashClass("input-control")
    const addOnClasses = useHashClass("input-addon")
    const labelClasses = useHashClass("input-label")
    const requiredClass = useHashClass("input-required")
    const handleValueChange = onChange
    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        const element = event.currentTarget
        const typed = element.value
        const next = formatPattern ? formatPattern(typed) : typed
        setInternalValue(next)
        if (next !== typed) {
          const caret = element.selectionStart
          element.value = next
          if (
            caret !== null &&
            element === element.ownerDocument.activeElement
          ) {
            const position = getFormattedCaret(typed, caret, next)
            element.setSelectionRange(position, position)
          }
        }
        handleValueChange?.(next, event)
      },
      [formatPattern, handleValueChange]
    )
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" && !event.nativeEvent.isComposing)
          onSubmit?.(event.currentTarget.value, event)
      },
      [onSubmit]
    )
    const handleKeyUp = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) => onKeyUp?.(event.key, event),
      [onKeyUp]
    )
    const handleKeyPress = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) =>
        onKeyPress?.(event.key, event),
      [onKeyPress]
    )
    const formattedValue =
      formatPattern && value !== undefined ? formatPattern(value) : value
    const formattedDefaultValue =
      formatPattern && defaultValue !== undefined
        ? formatPattern(defaultValue)
        : defaultValue
    const capitalize =
      autoCapitalize ??
      (type === InputType.email || type === InputType.password
        ? "none"
        : undefined)
    const securityValue = formattedValue ?? internalValue
    const securityLabel =
      accessibilityLabel ?? (typeof label === "string" ? label : undefined)
    const descriptionIds = [
      describedBy,
      sample ? sampleId : undefined,
      typeof help === "string" && help ? helpId : undefined,
    ]
      .filter(Boolean)
      .join(" ")
    const helpClassName = clsx(
      "input-help",
      status && `input-help--${status}`,
      disabled && "input-help--disabled"
    )
    const securityRuleItems = useMemo(
      () =>
        securityRules?.map((rule, index) => {
          const pattern = rule.patternValidator
          const safePattern = pattern
            ? new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, ""))
            : undefined
          return (
            <InputRule
              key={`${index}-${rule.label ?? "rule"}`}
              valid={safePattern?.test(securityValue) ?? false}
              dataAttribute={rule.dataAttribute}
            >
              {rule.label}
            </InputRule>
          )
        }),
      [securityRules, securityValue]
    )
    return (
      <>
        {label && (
          <Label htmlFor={inputId} className={labelClasses}>
            {label}
            {required && (
              <span className={requiredClass} aria-hidden="true">
                {" *"}
              </span>
            )}
          </Label>
        )}
        {sample && (
          <Text
            id={sampleId}
            className="input-sample"
            size="sm"
            color="primary"
          >
            {sample}
          </Text>
        )}
        <div
          className={controlClasses}
          data-status={status}
          data-disabled={disabled || undefined}
        >
          {addOnStart !== undefined && (
            <span className={addOnClasses}>{addOnStart}</span>
          )}
          <input
            ref={ref}
            id={label ? inputId : id}
            data-testid={testId}
            className={classes}
            style={style as CSSProperties}
            type={type}
            value={formattedValue}
            defaultValue={formattedDefaultValue}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            maxLength={maxLength}
            min={min}
            max={max}
            step={step}
            name={name}
            autoComplete={autoComplete}
            autoCapitalize={capitalize}
            enterKeyHint={enterKeyHint}
            autoFocus={autoFocus}
            aria-label={accessibilityLabel}
            aria-describedby={descriptionIds || undefined}
            aria-invalid={status === InputStatus.error || undefined}
            onChange={handleChange}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyDown={onSubmit && handleKeyDown}
            onKeyUp={onKeyUp && handleKeyUp}
            onKeyPress={onKeyPress && handleKeyPress}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          />
          {addOnEnd !== undefined && (
            <span className={addOnClasses}>{addOnEnd}</span>
          )}
        </div>
        {typeof help === "string" && help ? (
          <Text id={helpId} className={helpClassName}>
            {help}
          </Text>
        ) : (
          help
        )}
        {securityGauge && type === InputType.password && (
          <InputSecurity>
            <InputProgressBar accessibilityLabel={securityLabel} />
            {securityRules && (
              <InputRules accessibilityLabel={securityLabel}>
                {securityRuleItems}
              </InputRules>
            )}
          </InputSecurity>
        )}
      </>
    )
  }
)
Input.displayName = "Input"
