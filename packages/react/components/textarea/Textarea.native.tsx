import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor } from '@/components/icon'
import {
  InputAutoCapitalize,
  InputKeyboardAppearance,
  InputKeyboardType,
  InputTextContentType,
} from '@/components/input/InputEnum'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { StatusState } from '@/objects/facets/Status'
import { useEffect, useState, forwardRef } from 'react'
import { Text, TextInput, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { SpacerSize } from '@/components/spacer'
import { Text as TrilogyText } from '@/components/text'
import { TextLevels } from '@/components/text/TextEnum'
import { TextareaNativeProps, TextareaNativeRef } from '@/components/textarea/TextareaProps'
import { Theme } from '@/constants/theme'

/**
 * Textarea Component
 * Multi-line text field with optional label, sample, help text, icons and character counter.
 * @param label {string} Label displayed above the textarea.
 * @param sample {string} Sample text displayed below the label.
 * @param placeholder {string} Placeholder shown when the textarea is empty.
 * @param help {string} Help text displayed below the textarea.
 * @param iconNameLeft {IconName | IconNameValues} Icon displayed on the left of the textarea.
 * @param iconNameRight {IconName | IconNameValues} Icon displayed on the right of the textarea.
 * @param status {InputStatus | InputStatusValues | IconStatus} Status (SUCCESS|WARNING|DANGER|ERROR|DEFAULT, DANGER is deprecated). Web: adds the status class to the wrapper and the help. Native: SUCCESS, WARNING and ERROR color the border, help and right icon.
 * @param value {string} Controlled value. Web: forwarded to the textarea, the character counter still counts the internal typed value. Native: synced to the internal state when it changes.
 * @param defaultValue {string} Initial value, re-applied when it changes. Native: forwarded to the input but has no visible effect because the input is controlled by `value`.
 * @param disabled {boolean} Disables the textarea.
 * @param required {boolean} Displays an asterisk after the label. Web: also sets the `required` attribute.
 * @param maxLength {number} Maximum number of characters; also displays a `length/maxLength` counter.
 * @param name {string} Deprecated. Web: `name` attribute of the textarea. Native: only returned as `textareaName` (empty string when not set).
 * @param autoCapitalize {InputAutoCapitalize | InputAutoCapitalizeValues} Auto-capitalization (NONE|SENTENCES|WORDS|CHARACTERS). Native: default NONE.
 * @param autoCorrect {any} Auto-correction of the typed text. Native: default false.
 * @param autoCompleteType {InputAutoCompleteType | InputAutoCompleteTypeValues} Has no effect: it is not read by the component and is not a prop of the rendered textarea or TextInput.
 * @param onChange {(event: TextareaChangeEvent) => void} Called with `{ textareaName, textareaValue }` when the text changes.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param rows {number} Number of visible text lines.
 * @param minLength {number} Minimum number of characters.
 * @param testId {string} Test id set as `data-testid` on the textarea.
 * @param id {string} Id of the wrapper element, also used by the label `htmlFor`.
 * @param className {string} Additional CSS classes on the wrapper element.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param keyboardStyle {InputKeyboardAppearance | InputKeyboardAppearanceValues} Keyboard appearance (DEFAULT|LIGHT|DARK). Default: DEFAULT.
 * @param keyboardType {InputKeyboardType | InputKeyboardTypeValues} Keyboard type. Default: DEFAULT.
 * @param textContentType {InputTextContentType | InputTextContentTypeValues} Content type hint given to the keyboard and the system. Default: NONE.
 * @param customHeight {number} Height of the textarea. Default: 120.
 * @param accessibilityLabel {string} Accessibility label of the TextInput.
 */
const Textarea = forwardRef<TextareaNativeRef, TextareaNativeProps>(
  (
    {
      defaultValue,
      name,
      sample,
      onChange,
      disabled,
      help,
      placeholder,
      keyboardStyle,
      autoCapitalize,
      autoCorrect,
      textContentType,
      keyboardType,
      status,
      maxLength,
      label,
      iconNameLeft,
      iconNameRight,
      customHeight = 120,
      value,
      required,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [_value, setValue] = useState<string>(value || '')
    const [isFocus, setIsFocus] = useState<boolean>(false)
    const getTextareaColor = isFocus ? TrilogyColor.MAIN : TrilogyColor.NEUTRAL

    const getStatusColor =
      status === 'success'
        ? StatusState.SUCCESS
        : status === 'warning'
        ? StatusState.WARNING
        : status === 'error'
        ? StatusState.ERROR
        : getTextareaColor

    const borderColorTextarea = getColorStyle(getStatusColor)
    const helpColor = getColorStyle(getStatusColor)
    const colorTextarea = getColorStyle(TrilogyColor.MAIN)
    const backgroundColorTeaxtarea = getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : TrilogyColor.BACKGROUND)
    const counterColor = getColorStyle(TrilogyColor.MAIN)
    const counterBackground = getColorStyle(disabled ? TrilogyColor.DISABLED : TrilogyColor.BACKGROUND)
    const placeholderTextColor = getColorStyle(disabled ? TrilogyColor.DISABLED : TrilogyColor.FONT_PLACEHOLDER)

    const styles = memoStyles({
      textarea: {
        borderWidth: isFocus ? 2 : 1,
        borderRadius: Theme.radius.sm,
        borderColor: borderColorTextarea,
        height: customHeight,
        justifyContent: 'flex-start',
        paddingLeft: (iconNameLeft && isFocus && 47) || (iconNameLeft && 48) || 16,
        paddingRight: (iconNameRight && 48) || 16,
        paddingTop: isFocus ? 10 : 11,
        textAlignVertical: 'top',
        color: colorTextarea,
        backgroundColor: backgroundColorTeaxtarea,
      },
      help: {
        fontSize: 12,
        color: helpColor,
        paddingLeft: 4,
        paddingTop: 2,
      },
      counter: {
        fontSize: 10,
        color: counterColor,
        position: 'absolute',
        bottom: help ? 24 : 8,
        right: 8,
        backgroundColor: counterBackground,
        padding: 3,
      },
      leftIcon: {
        position: 'absolute',
        top: (label && sample && 67) || (label && !sample && 42) || 45,
        left: 16,
        zIndex: 10,
      },
      rightIcon: {
        position: 'absolute',
        top: (label && sample && 67) || (label && !sample && 42) || 45,
        right: 16,
        zIndex: 10,
      },
    })

    useEffect(() => {
      setValue(value ?? '')
    }, [value])

    return (
      <View style={{ gap: SpacerSize.THREE }}>
        {label && (
          <TrilogyText typo={TypographyColor.TEXT_MAIN}>
            {label} {label && required && <TrilogyText typo={TypographyColor.TEXT_ERROR}>*</TrilogyText>}
          </TrilogyText>
        )}

        {sample && (
          <TrilogyText level={TextLevels.THREE} typo={TypographyColor.TEXT_MAIN}>
            {sample}
          </TrilogyText>
        )}

        {iconNameLeft && (
          <Text style={styles.leftIcon}>
            <Icon name={iconNameLeft} size='small' />
          </Text>
        )}

        <TextInput
          ref={ref}
          maxLength={maxLength}
          value={_value}
          defaultValue={defaultValue}
          editable={!disabled}
          multiline={true}
          keyboardAppearance={keyboardStyle || InputKeyboardAppearance.DEFAULT}
          autoCapitalize={autoCapitalize || InputAutoCapitalize.NONE}
          autoCorrect={autoCorrect || false}
          textContentType={textContentType || InputTextContentType.NONE}
          keyboardType={keyboardType || InputKeyboardType.DEFAULT}
          onChangeText={(text) => {
            setValue(text)
            if (onChange) {
              onChange({
                textareaName: (name && name) || '',
                textareaValue: text,
              })
            }
          }}
          placeholder={placeholder}
          style={styles.textarea}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          placeholderTextColor={placeholderTextColor}
          {...others}
        />

        {iconNameRight && (
          <Text style={styles.rightIcon}>
            <Icon name={iconNameRight} size='small' color={status && (status.toUpperCase() as IconColor)} />
          </Text>
        )}

        {maxLength && (
          <Text style={styles.counter}>{_value ? `${_value?.length} / ${maxLength}` : `0 / ${maxLength}`}</Text>
        )}
        {help && <Text style={styles.help}>{help}</Text>}
      </View>
    )
  },
)

Textarea.displayName = ComponentName.Textarea

export default Textarea
