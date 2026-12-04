import {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type KeyUpEvent,
  type PointerEvent,
  type StyleProp,
  type TextInputChangeEvent,
  type TextInputFocusEvent,
  type TextInputKeyPressEvent,
  type TextInputSubmitEditingEvent,
  type TextStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { Label } from "../label/label.native"
import { useInputStyles } from "./input.styles.native"
import { InputStatus, InputType, type InputProps } from "./input.types"
import { InputGroupContext } from "./inputGroupContext"

export type InputNativeRef = ComponentRef<typeof TextInput>

const KEYBOARDS: Partial<Record<InputType, KeyboardTypeOptions>> = {
  [InputType.email]: "email-address",
  [InputType.number]: "numeric",
  [InputType.tel]: "phone-pad",
  [InputType.url]: "url",
}

/**
 * Input is a single-line text control; compose it with Field and InputGroup.
 * @param label {ReactNode} Visible label above the input; optional. Names the input when it is text and there is no `accessibilityLabel`
 * @param type {InputType | `${InputType}`} Input purpose: `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date` or `datetime-local`; defaults to `text`. `email`, `number`, `tel` and `url` pick the keyboard; `date` and `datetime-local` are plain text fields
 * @param status {InputStatus | `${InputStatus}`} Validation status; unset by default
 * @param value {string} Controlled value
 * @param defaultValue {string} Initial uncontrolled value
 * @param onValueChange {(value: string, event: InteractionEvent) => void} Reports the value and original event
 * @param placeholder {string} Empty-field hint
 * @param disabled {boolean} Prevents interaction
 * @param readOnly {boolean} Prevents editing
 * @param required {boolean} Marks the field required; with a `label`, a ` *` in the accent color follows it
 * @param maxLength {number} Maximum character count
 * @param autoComplete {string} Autofill hint
 * @param autoCapitalize {InputAutoCapitalize | `${InputAutoCapitalize}`} Automatic capitalization: `none`, `sentences`, `words` or `characters`; `none` for `email` and `password` by default
 * @param enterKeyHint {InputEnterKeyHint | `${InputEnterKeyHint}`} Label of the action key of the keyboard: `enter`, `done`, `go`, `next`, `previous`, `search` or `send`
 * @param autoFocus {boolean} Focuses the input when it is first shown
 * @param formatPattern {(value: string) => string} Formats the text on every change and the shown `value` and `defaultValue`; the caret goes to the end when the text changes
 * @param onSubmit {(value: string, event: InteractionEvent) => void} Called with the text and the event when the action key of the keyboard is pressed
 * @param onFocus {(event: InteractionEvent) => void} Focus event
 * @param onBlur {(event: InteractionEvent) => void} Blur event
 * @param onKeyUp {(key: string, event: InteractionEvent) => void} Called with the key and the event when a key is released; only hardware keyboards report it
 * @param onKeyPress {(key: string, event: InteractionEvent) => void} Called with the key and the event when a key is pressed
 * @param onMouseEnter {(event: InteractionEvent) => void} Called with the pointer enter event
 * @param onMouseLeave {(event: InteractionEvent) => void} Called with the pointer leave event
 * @param accessibilityLabel {string} Accessible name when no visible label is associated
 * @param id {string} Element identifier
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
  InputProps & RefAttributes<InputNativeRef>
> = forwardRef<InputNativeRef, InputProps>(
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
      autoComplete,
      autoCapitalize,
      enterKeyHint,
      autoFocus,
      formatPattern,
      onSubmit,
      onFocus,
      onBlur,
      onKeyUp,
      onKeyPress,
      onMouseEnter,
      onMouseLeave,
      accessibilityLabel,
      accessibilityHint,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const styles = useInputStyles()
    const { colors, mode } = useTrilogyContext()
    const group = useContext(InputGroupContext)
    const [focused, setFocused] = useState(false)
    const [formatted, setFormatted] = useState(
      formatPattern ? formatPattern(defaultValue ?? "") : ""
    )
    const setGroupState = group?.setState
    useEffect(() => {
      setGroupState?.({ focused, disabled: !!disabled, status })
    }, [setGroupState, focused, disabled, status])
    useEffect(
      () => () => setGroupState?.({ focused: false, disabled: false }),
      [setGroupState]
    )
    const onChange = useCallback(
      (event: TextInputChangeEvent) => {
        const typed = event.nativeEvent.text
        const next = formatPattern ? formatPattern(typed) : typed
        if (formatPattern && value === undefined) setFormatted(next)
        onValueChange?.(next, event as unknown as InteractionEvent)
      },
      [onValueChange, formatPattern, value]
    )
    const handleSubmit = useCallback(
      (event: TextInputSubmitEditingEvent) =>
        onSubmit?.(
          event.nativeEvent.text,
          event as unknown as InteractionEvent
        ),
      [onSubmit]
    )
    const handleFocus = useCallback(
      (event: TextInputFocusEvent) => {
        setFocused(true)
        onFocus?.(event as unknown as InteractionEvent)
      },
      [onFocus]
    )
    const handleBlur = useCallback(
      (event: TextInputFocusEvent) => {
        setFocused(false)
        onBlur?.(event as unknown as InteractionEvent)
      },
      [onBlur]
    )
    const handleKeyPress = useCallback(
      (event: TextInputKeyPressEvent) =>
        onKeyPress?.(
          event.nativeEvent.key,
          event as unknown as InteractionEvent
        ),
      [onKeyPress]
    )
    const handleKeyUp = useCallback(
      (event: KeyUpEvent) =>
        onKeyUp?.(event.nativeEvent.key, event as unknown as InteractionEvent),
      [onKeyUp]
    )
    const handlePointerEnter = useCallback(
      (event: PointerEvent) =>
        onMouseEnter?.(event as unknown as InteractionEvent),
      [onMouseEnter]
    )
    const handlePointerLeave = useCallback(
      (event: PointerEvent) =>
        onMouseLeave?.(event as unknown as InteractionEvent),
      [onMouseLeave]
    )
    const inputStyle = useMemo(
      () => [
        styles.input.base,
        group && styles.input.grouped,
        !group && focused && styles.input.focused,
        !group && status && styles.input[status],
        disabled && styles.input.disabled,
        style as StyleProp<TextStyle>,
      ],
      [styles, group, focused, status, disabled, style]
    )
    const accessibilityState = useMemo(
      () => ({ disabled: !!disabled }),
      [disabled]
    )
    const containerStyle = useMemo(
      () => [styles.container.view, group && styles.container.grouped],
      [styles, group]
    )
    const capitalize =
      autoCapitalize ??
      (type === InputType.email || type === InputType.password
        ? "none"
        : undefined)
    const accessibleName =
      accessibilityLabel ?? (typeof label === "string" ? label : undefined)
    return (
      <View style={containerStyle}>
        {label ? (
          <Label>
            {label}
            {required ? <Text style={styles.required.text}>{" *"}</Text> : null}
          </Label>
        ) : null}
        <TextInput
          ref={ref}
          nativeID={id}
          testID={testId}
          value={formatPattern ? formatPattern(value ?? formatted) : value}
          defaultValue={formatPattern ? undefined : defaultValue}
          onChange={onChange}
          onSubmitEditing={onSubmit && handleSubmit}
          enterKeyHint={enterKeyHint}
          autoFocus={autoFocus}
          autoCapitalize={capitalize}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyPress={onKeyPress && handleKeyPress}
          onKeyUp={onKeyUp && handleKeyUp}
          onPointerEnter={onMouseEnter && handlePointerEnter}
          onPointerLeave={onMouseLeave && handlePointerLeave}
          placeholder={placeholder}
          placeholderTextColor={colors[mode].colorPlaceholder}
          editable={!disabled && !readOnly}
          readOnly={disabled || readOnly}
          maxLength={maxLength}
          secureTextEntry={type === InputType.password}
          keyboardType={KEYBOARDS[type as InputType] ?? "default"}
          autoComplete={
            autoComplete as React.ComponentProps<
              typeof TextInput
            >["autoComplete"]
          }
          accessibilityLabel={accessibleName}
          accessibilityHint={accessibilityHint}
          accessibilityState={accessibilityState}
          aria-invalid={status === InputStatus.error || undefined}
          aria-required={required}
          style={inputStyle}
        />
      </View>
    )
  }
)
Input.displayName = "Input"
