import {
  forwardRef,
  useCallback,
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
  useWindowDimensions,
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
import { themedStyles } from "./textarea.styles.native"
import { TextareaStatus, type TextareaProps } from "./textarea.types"

const styles = StyleSheet.create({
  container: { alignSelf: "stretch" },
  input: { textAlignVertical: "top" },
  counter: { position: "absolute", right: 0, bottom: 0 },
  controlFocused: { outlineStyle: "solid", outlineOffset: 0 },
})

/** Textarea is a multiline text field with an optional character counter.
 * @param label {ReactNode} Visible label; text labels name the field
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
  TextareaProps & RefAttributes<ComponentRef<typeof TextInput>>
> = forwardRef<ComponentRef<typeof TextInput>, TextareaProps>(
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
      accessibilityHint,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { colors, mode, fonts, spacings } = useTrilogyContext()
    const { fontScale } = useWindowDimensions()
    const [focused, setFocused] = useState(false)
    const [internalValue, setInternalValue] = useState(defaultValue ?? "")
    const safeRows =
      Number.isFinite(rows) && rows > 0 ? Math.max(1, Math.floor(rows)) : 4
    const sizing = useMemo(
      () => ({
        minHeight:
          safeRows * fonts.fontSizeBase * 1.25 * fontScale +
          spacings.spacingXs * 2 +
          (maxLength !== undefined ? fonts.fontSizeSm * fontScale : 0),
        paddingBottom:
          spacings.spacingXs +
          (maxLength !== undefined ? fonts.fontSizeSm * fontScale : 0),
      }),
      [
        safeRows,
        fonts.fontSizeBase,
        fonts.fontSizeSm,
        fontScale,
        spacings.spacingXs,
        maxLength,
      ]
    )
    const accessibilityState = useMemo(
      () => ({ disabled: !!disabled }),
      [disabled]
    )
    const handleChange = useCallback(
      (event: TextInputChangeEvent) => {
        setInternalValue(event.nativeEvent.text)
        onChange?.(event.nativeEvent.text, event as unknown as InteractionEvent)
      },
      [onChange]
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
    const handleEnter = useCallback(
      (event: PointerEvent) =>
        onMouseEnter?.(event as unknown as InteractionEvent),
      [onMouseEnter]
    )
    const handleLeave = useCallback(
      (event: PointerEvent) =>
        onMouseLeave?.(event as unknown as InteractionEvent),
      [onMouseLeave]
    )
    const hint =
      accessibilityHint ??
      ([sample, typeof help === "string" ? help : undefined]
        .filter(Boolean)
        .join(" ") ||
        undefined)
    return (
      <View style={[styles.container, themedStyles.default[mode].container]}>
        {label ? (
          <Label>
            {label}
            {required ? (
              <Text
                style={themedStyles.default[mode].requiredText}
                accessibilityElementsHidden
                importantForAccessibility="no"
              >
                {" *"}
              </Text>
            ) : null}
          </Label>
        ) : null}
        {sample ? (
          <Text style={themedStyles.default[mode].sampleText}>{sample}</Text>
        ) : null}
        <View
          style={[
            themedStyles.default[mode].controlBase,
            focused && styles.controlFocused,
            focused && themedStyles.default[mode].controlFocused,
            status === TextareaStatus.success &&
              themedStyles.default[mode].controlSuccess,
            status === TextareaStatus.warning &&
              themedStyles.default[mode].controlWarning,
            status === TextareaStatus.error &&
              themedStyles.default[mode].controlError,
            disabled && themedStyles.default[mode].controlDisabled,
          ]}
        >
          <TextInput
            ref={ref}
            nativeID={id}
            testID={testId}
            multiline
            numberOfLines={safeRows}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyPress={onKeyPress && handleKeyPress}
            onKeyUp={onKeyUp && handleKeyUp}
            onPointerEnter={onMouseEnter && handleEnter}
            onPointerLeave={onMouseLeave && handleLeave}
            placeholder={placeholder}
            placeholderTextColor={colors[mode].colorPlaceholder}
            editable={!disabled && !readOnly}
            readOnly={disabled || readOnly}
            maxLength={maxLength}
            autoCapitalize={autoCapitalize}
            enterKeyHint={enterKeyHint}
            autoComplete={
              autoComplete as React.ComponentProps<
                typeof TextInput
              >["autoComplete"]
            }
            autoFocus={autoFocus}
            accessibilityLabel={
              accessibilityLabel ??
              (typeof label === "string" ? label : undefined)
            }
            accessibilityHint={hint}
            accessibilityState={accessibilityState}
            aria-invalid={status === TextareaStatus.error || undefined}
            aria-required={required}
            style={[
              styles.input,
              themedStyles.default[mode].inputText,
              disabled && themedStyles.default[mode].inputDisabled,
              sizing,
              style as StyleProp<TextStyle>,
            ]}
          />
          {maxLength !== undefined && (
            <Text
              accessibilityElementsHidden
              importantForAccessibility="no"
              pointerEvents="none"
              style={[
                styles.counter,
                themedStyles.default[mode].counterText,
                disabled && themedStyles.default[mode].counterDisabled,
              ]}
            >
              {(value ?? internalValue).length}/{maxLength}
            </Text>
          )}
        </View>
        {typeof help === "string" && help ? (
          <Text
            style={
              disabled
                ? themedStyles.default[mode].helpDisabled
                : status === TextareaStatus.success
                  ? themedStyles.default[mode].helpSuccess
                  : status === TextareaStatus.warning
                    ? themedStyles.default[mode].helpWarning
                    : status === TextareaStatus.error
                      ? themedStyles.default[mode].helpError
                      : themedStyles.default[mode].helpDefault
            }
          >
            {help}
          </Text>
        ) : (
          help
        )}
      </View>
    )
  }
)
Textarea.displayName = "Textarea"
