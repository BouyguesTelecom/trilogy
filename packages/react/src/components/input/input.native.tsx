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
  TextInput,
  View,
  type KeyUpEvent,
  type PointerEvent,
  type StyleProp,
  type TextInputChangeEvent,
  type TextInputFocusEvent,
  type TextInputKeyPressEvent,
  type TextStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { Label } from "../label/label.native"
import { useInputStyles } from "./input.styles.native"
import { InputStatus, InputType, type InputProps } from "./input.types"
import { InputGroupContext } from "./inputGroupContext"

export type InputNativeRef = ComponentRef<typeof TextInput>

/**
 * Input is a single-line text control; compose it with Field and InputGroup.
 * @param label {ReactNode} Visible label above the input; optional. Names the input when it is text and there is no `accessibilityLabel`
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
    const setGroupState = group?.setState
    useEffect(() => {
      setGroupState?.({ focused, disabled: !!disabled, status })
    }, [setGroupState, focused, disabled, status])
    useEffect(
      () => () => setGroupState?.({ focused: false, disabled: false }),
      [setGroupState]
    )
    const onChange = useCallback(
      (event: TextInputChangeEvent) =>
        onValueChange?.(
          event.nativeEvent.text,
          event as unknown as InteractionEvent
        ),
      [onValueChange]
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
    const input = (
      <TextInput
        ref={ref}
        nativeID={id}
        testID={testId}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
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
        keyboardType={
          type === InputType.email
            ? "email-address"
            : type === InputType.number
              ? "numeric"
              : "default"
        }
        autoComplete={
          autoComplete as React.ComponentProps<typeof TextInput>["autoComplete"]
        }
        accessibilityLabel={
          accessibilityLabel ?? (typeof label === "string" ? label : undefined)
        }
        accessibilityHint={accessibilityHint}
        accessibilityState={accessibilityState}
        aria-invalid={status === InputStatus.error || undefined}
        aria-required={required}
        style={inputStyle}
      />
    )
    if (!label) return input
    return (
      <View style={styles.container.view}>
        <Label>{label}</Label>
        {input}
      </View>
    )
  }
)
Input.displayName = "Input"
