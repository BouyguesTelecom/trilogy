import {
  forwardRef,
  useContext,
  useId,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { Label } from "../label/label.web"
import { InputStatus, InputType, type InputProps } from "./input.types"
import { InputGroupContext } from "./inputGroupContext"

export type InputRef = HTMLInputElement

/**
 * Input is a single-line text control; compose it with Field and InputGroup.
 * @param label {ReactNode} Visible label linked to the input; optional
 * @param type {InputType | `${InputType}`} Input purpose; defaults to `text`
 * @param status {InputStatus | `${InputStatus}`} Validation status; unset by default
 * @param value {string} Controlled value
 * @param defaultValue {string} Initial uncontrolled value
 * @param onValueChange {(value: string, event: InteractionEvent) => void} Reports the value and original event
 * @param placeholder {string} Empty-field hint
 * @param disabled {boolean} Prevents interaction
 * @param readOnly {boolean} Prevents editing
 * @param required {boolean} Marks the field required
 * @param maxLength {number} Maximum character count
 * @param autoComplete {string} Autofill hint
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
      type = InputType.text,
      status,
      value,
      defaultValue,
      onValueChange,
      placeholder,
      disabled,
      readOnly,
      required,
      maxLength,
      name,
      describedBy,
      autoComplete,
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
    const group = useContext(InputGroupContext)
    const classes = useHashClass(
      clsx("input", group && "input--grouped", className)
    )
    const containerClasses = useHashClass("input-container")
    const input = (
      <input
        ref={ref}
        id={label ? inputId : id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        type={type}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        maxLength={maxLength}
        name={name}
        autoComplete={autoComplete}
        aria-label={accessibilityLabel}
        aria-describedby={describedBy}
        aria-invalid={status === InputStatus.error || undefined}
        data-status={status}
        onChange={(event) => onValueChange?.(event.currentTarget.value, event)}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyUp={onKeyUp && ((event) => onKeyUp(event.key, event))}
        onKeyPress={onKeyPress && ((event) => onKeyPress(event.key, event))}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      />
    )
    if (!label) return input
    return (
      <div className={containerClasses}>
        <Label htmlFor={inputId}>{label}</Label>
        {input}
      </div>
    )
  }
)
Input.displayName = "Input"
