import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import { Control } from "../control"
import { Help } from "../help"
import { Label } from "../label/label.web"
import { Sample } from "../sample"
import { Text } from "../text"
import { TextareaStatus, type TextareaProps } from "./textarea.types"

/** Textarea is a multiline text field with an optional character counter.
 * @param label {ReactNode} Visible label linked to the field
 * @param sample {string} Example below the label
 * @param help {ReactNode} Help below the field
 * @param status {TextareaStatus | `${TextareaStatus}`} Validation status
 * @param value {string} Controlled value
 * @param defaultValue {string} Initial uncontrolled value
 * @param onChange {(value: string, event: InteractionEvent) => void} New value and original event
 * @param placeholder {string} Empty-field hint
 * @param disabled {boolean} Prevents interaction
 * @param readOnly {boolean} Prevents editing
 * @param required {boolean} Marks the field required
 * @param maxLength {number} Maximum length; displays a counter
 * @param rows {number} Visible lines; defaults to 4
 * @param autoCapitalize {TextareaAutoCapitalize | `${TextareaAutoCapitalize}`} Automatic capitalization
 * @param enterKeyHint {TextareaEnterKeyHint | `${TextareaEnterKeyHint}`} Keyboard action label
 * @param autoComplete {string} Autofill hint
 * @param autoFocus {boolean} Focuses the field when mounted
 * @param onFocus {(event: InteractionEvent) => void} Focus event
 * @param onBlur {(event: InteractionEvent) => void} Blur event
 * @param onKeyUp {(key: string, event: InteractionEvent) => void} Key release
 * @param onKeyPress {(key: string, event: InteractionEvent) => void} Key press
 * @param onMouseEnter {(event: InteractionEvent) => void} Pointer enters
 * @param onMouseLeave {(event: InteractionEvent) => void} Pointer leaves
 * @param accessibilityLabel {string} Accessible name
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CommonProps["style"]} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param name {string} Form field name
 * @param describedBy {string} Additional description IDs
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityHint {string} Accessible description
 */
export const Textarea: ForwardRefExoticComponent<
  TextareaProps & RefAttributes<HTMLTextAreaElement>
> = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      sample,
      help,
      status,
      value,
      defaultValue,
      onChange,
      placeholder,
      disabled,
      readOnly,
      required,
      maxLength,
      rows = 4,
      autoCapitalize,
      enterKeyHint,
      autoComplete,
      autoFocus,
      onFocus,
      onBlur,
      onKeyUp,
      onKeyPress,
      onMouseEnter,
      onMouseLeave,
      accessibilityLabel,
      id,
      testId,
      style,
      name,
      describedBy,
      className,
    },
    ref
  ) => {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    const sampleId = useId()
    const helpId = useId()
    const element = useRef<HTMLTextAreaElement | null>(null)

    const [internalValue, setInternalValue] = useState(defaultValue ?? "")

    const inputClass = useHashClass(clsx("textarea", className))
    const counterClass = useHashClass("textarea-counter")
    const descriptions = [
      describedBy,
      sample && sampleId,
      typeof help === "string" && help && helpId,
    ]
      .filter(Boolean)
      .join(" ")

    const setRef = useCallback(
      (node: HTMLTextAreaElement | null) => {
        element.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    const handleChange = useCallback(
      (event: ChangeEvent<HTMLTextAreaElement>) => {
        setInternalValue(event.currentTarget.value)
        onChange?.(event.currentTarget.value, event)
      },
      [onChange]
    )

    const handleKeyUp = useCallback(
      (event: KeyboardEvent<HTMLTextAreaElement>) =>
        onKeyUp?.(event.key, event),
      [onKeyUp]
    )
    const handleKeyPress = useCallback(
      (event: KeyboardEvent<HTMLTextAreaElement>) =>
        onKeyPress?.(event.key, event),
      [onKeyPress]
    )

    useEffect(() => {
      const form = element.current?.form
      if (!form) return
      const reset = (event: Event) => {
        queueMicrotask(() => {
          if (!event.defaultPrevented && value === undefined)
            setInternalValue(defaultValue ?? "")
        })
      }
      form.addEventListener("reset", reset)
      return () => form.removeEventListener("reset", reset)
    }, [value, defaultValue])

    return (
      <>
        {label && (
          <Label htmlFor={fieldId}>
            {label}
            {required && (
              <Text color="error" aria-hidden="true" markup="span">
                {" *"}
              </Text>
            )}
          </Label>
        )}
        {sample && <Sample id={sampleId}>{sample}</Sample>}
        <Control
          status={status}
          disabled={disabled}
          counter={maxLength !== undefined}
        >
          <textarea
            ref={setRef}
            id={label ? fieldId : id}
            data-testid={testId}
            className={inputClass}
            style={style as CSSProperties}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            maxLength={maxLength}
            name={name}
            autoCapitalize={autoCapitalize}
            enterKeyHint={enterKeyHint}
            autoComplete={autoComplete}
            autoFocus={autoFocus}
            aria-label={accessibilityLabel}
            aria-describedby={descriptions || undefined}
            aria-invalid={status === TextareaStatus.error || undefined}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyUp={onKeyUp && handleKeyUp}
            onKeyPress={onKeyPress && handleKeyPress}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
          />
          {maxLength !== undefined && (
            <span className={counterClass} aria-hidden="true">
              {(value ?? internalValue).length}/{maxLength}
            </span>
          )}
        </Control>
        {typeof help === "string" && help ? (
          <Help id={helpId} status={status} disabled={disabled}>
            {help}
          </Help>
        ) : (
          help
        )}
      </>
    )
  }
)
Textarea.displayName = "Textarea"
