import {
  forwardRef,
  useCallback,
  useId,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  StyleSheet,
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
import { themedStyles } from "./input.styles.native"
import { InputStatus, InputType, type InputProps } from "./input.types"
import { InputProgressBar } from "./progressBar/inputProgressBar.native"
import { InputRule } from "./rule/inputRule.native"
import { InputRules } from "./rules/inputRules.native"
import { InputSecurity } from "./security/inputSecurity.native"

export type InputNativeRef = ComponentRef<typeof TextInput>

const styles = StyleSheet.create({
  containerView: { alignSelf: "stretch" },
  controlBase: { flexDirection: "row", alignItems: "center" },
  controlFocused: { outlineStyle: "solid", outlineOffset: 0 },
  addOnView: { justifyContent: "center", alignItems: "center" },
  inputBase: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  inputAddOn: { flexGrow: 1, flexShrink: 1, minWidth: 0, borderWidth: 0 },
  inputFocused: { outlineStyle: "solid", outlineOffset: 0 },
})

const KEYBOARDS: Partial<Record<InputType, KeyboardTypeOptions>> = {
  [InputType.email]: "email-address",
  [InputType.number]: "numeric",
  [InputType.tel]: "phone-pad",
  [InputType.url]: "url",
}

/**
 * Input is a single-line text control with optional leading or trailing content.
 * @param addOnStart {ReactNode} Content placed before the input; interactive content needs its own accessible name
 * @param addOnEnd {ReactNode} Content placed after the input; interactive content needs its own accessible name
 * @param securityGauge {boolean} Shows the password-strength gauge when `type` is `password`
 * @param securityRules {InputSecurityRule[]} Requirements evaluated against the current value when `securityGauge` is enabled
 * @param label {ReactNode} Visible label above the input; optional. Names the input when it is text and there is no `accessibilityLabel`
 * @param sample {string} Example or supplementary text below the label; shown when a label is present
 * @param help {string | ReactNode} Help below the input; string content is used as the accessibility hint when none is provided
 * @param type {InputType | `${InputType}`} Input purpose: `text`, `email`, `password`, `search`, `number`, `tel`, `url`, `date` or `datetime-local`; defaults to `text`. `email`, `number`, `tel` and `url` pick the keyboard; `date` and `datetime-local` are plain text fields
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
      onChange: onChangeCallback,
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
    const { colors, mode } = useTrilogyContext()
    const sampleId = useId()
    const helpId = useId()
    const hasAddOn = addOnStart !== undefined || addOnEnd !== undefined
    const [focused, setFocused] = useState(false)
    const [formatted, setFormatted] = useState(
      formatPattern ? formatPattern(defaultValue ?? "") : (defaultValue ?? "")
    )
    const handleValueChange = onChangeCallback
    const handleChange = useCallback(
      (event: TextInputChangeEvent) => {
        const typed = event.nativeEvent.text
        const next = formatPattern ? formatPattern(typed) : typed
        if ((formatPattern || securityGauge) && value === undefined)
          setFormatted(next)
        handleValueChange?.(next, event as unknown as InteractionEvent)
      },
      [handleValueChange, formatPattern, value, securityGauge]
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
    const accessibilityState = useMemo(
      () => ({ disabled: !!disabled }),
      [disabled]
    )
    const capitalize =
      autoCapitalize ??
      (type === InputType.email || type === InputType.password
        ? "none"
        : undefined)
    const accessibleName =
      accessibilityLabel ?? (typeof label === "string" ? label : undefined)
    const effectiveAccessibilityHint =
      accessibilityHint ??
      ([label ? sample : undefined, typeof help === "string" ? help : undefined]
        .filter(Boolean)
        .join(" ") ||
        undefined)
    const securityValue =
      value !== undefined
        ? formatPattern
          ? formatPattern(value)
          : value
        : formatted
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
    const inputField = (
      <TextInput
        ref={ref}
        nativeID={id}
        testID={testId}
        value={formatPattern ? formatPattern(value ?? formatted) : value}
        defaultValue={formatPattern ? undefined : defaultValue}
        onChange={handleChange}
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
          autoComplete as React.ComponentProps<typeof TextInput>["autoComplete"]
        }
        accessibilityLabel={accessibleName}
        accessibilityHint={effectiveAccessibilityHint}
        accessibilityState={accessibilityState}
        aria-invalid={status === InputStatus.error || undefined}
        aria-required={required}
        style={[
          themedStyles.default[mode].inputBase,
          styles.inputBase,
          hasAddOn && themedStyles.default[mode].inputAddOn,
          hasAddOn && styles.inputAddOn,
          !hasAddOn && focused && themedStyles.default[mode].inputFocused,
          !hasAddOn && focused && styles.inputFocused,
          !hasAddOn &&
            status === InputStatus.success &&
            themedStyles.default[mode].inputSuccess,
          !hasAddOn &&
            status === InputStatus.warning &&
            themedStyles.default[mode].inputWarning,
          !hasAddOn &&
            status === InputStatus.error &&
            themedStyles.default[mode].inputError,
          disabled && themedStyles.default[mode].inputDisabled,
          style as StyleProp<TextStyle>,
        ]}
      />
    )
    return (
      <View
        style={[themedStyles.default[mode].containerView, styles.containerView]}
      >
        {label ? (
          <Label>
            {label}
            {required ? (
              <Text style={themedStyles.default[mode].requiredText}>
                {" *"}
              </Text>
            ) : null}
          </Label>
        ) : null}
        {label && sample ? (
          <Text
            nativeID={sampleId}
            style={themedStyles.default[mode].sampleText}
          >
            {sample}
          </Text>
        ) : null}
        {hasAddOn ? (
          <View
            style={[
              themedStyles.default[mode].controlBase,
              styles.controlBase,
              focused && themedStyles.default[mode].controlFocused,
              focused && styles.controlFocused,
              status === InputStatus.success &&
                themedStyles.default[mode].controlSuccess,
              status === InputStatus.warning &&
                themedStyles.default[mode].controlWarning,
              status === InputStatus.error &&
                themedStyles.default[mode].controlError,
              disabled && themedStyles.default[mode].controlDisabled,
            ]}
          >
            {addOnStart !== undefined && (
              <View
                style={[themedStyles.default[mode].addOnView, styles.addOnView]}
              >
                {typeof addOnStart === "string" ||
                typeof addOnStart === "number" ? (
                  <Text style={themedStyles.default[mode].addOnText}>
                    {addOnStart}
                  </Text>
                ) : (
                  addOnStart
                )}
              </View>
            )}
            {inputField}
            {addOnEnd !== undefined && (
              <View
                style={[themedStyles.default[mode].addOnView, styles.addOnView]}
              >
                {typeof addOnEnd === "string" ||
                typeof addOnEnd === "number" ? (
                  <Text style={themedStyles.default[mode].addOnText}>
                    {addOnEnd}
                  </Text>
                ) : (
                  addOnEnd
                )}
              </View>
            )}
          </View>
        ) : (
          inputField
        )}
        {typeof help === "string" && help ? (
          <Text
            nativeID={helpId}
            testID="input-help"
            style={
              disabled
                ? themedStyles.default[mode].helpDisabled
                : status === InputStatus.success
                  ? themedStyles.default[mode].helpSuccess
                  : status === InputStatus.warning
                    ? themedStyles.default[mode].helpWarning
                    : status === InputStatus.error
                      ? themedStyles.default[mode].helpError
                      : themedStyles.default[mode].helpDefault
            }
          >
            {help}
          </Text>
        ) : (
          help
        )}
        {securityGauge && type === InputType.password && (
          <InputSecurity>
            <InputProgressBar accessibilityLabel={accessibleName} />
            {securityRules && (
              <InputRules accessibilityLabel={accessibleName}>
                {securityRuleItems}
              </InputRules>
            )}
          </InputSecurity>
        )}
      </View>
    )
  }
)
Input.displayName = "Input"
