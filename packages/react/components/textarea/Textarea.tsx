
import { Icon } from '@/components/icon'
import { Text, TextLevels, TextMarkup } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { useEffect, useState, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { TextareaProps, TextareaRef } from '@/components/textarea/TextareaProps'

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
const Textarea = forwardRef<TextareaRef, TextareaProps>(
  (
    {
      className,
      id,
      sample,
      required,
      disabled,
      onChange,
      placeholder,
      defaultValue,
      help,
      status,
      rows,
      label,
      maxLength,
      minLength,
      iconNameLeft,
      iconNameRight,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [value, setValue] = useState(defaultValue || '')
    const { styled } = useTrilogyContext()

    useEffect(() => {
      setValue(defaultValue || '')
    }, [defaultValue])

    const wrapperClasses = hashClass(styled, clsx('field textarea-wrapper', className, status && is(status)))
    const classes = hashClass(styled, clsx('textarea'))
    const helpClasses = clsx('help', status && is(status))
    const counterClasses = hashClass(styled, clsx('counter', maxLength))

    const controlClasses = hashClass(
      styled,
      clsx('control', iconNameLeft && has('icons-left'), iconNameRight && has('icons-right')),
    )

    return (
      <div id={id} className={wrapperClasses}>
        {label && (
          <label className={hashClass(styled, 'textarea-label')} htmlFor={id}>
            {label}{' '}
            {required && (
              <Text markup={TextMarkup.SPAN} typo={TypographyColor.TEXT_ERROR}>
                *
              </Text>
            )}
          </label>
        )}
        {sample && (
          <Text className='input-sample' level={TextLevels.TWO} id={id}>
            {sample}
          </Text>
        )}

        <div className={controlClasses}>
          <textarea
            data-testid={testId}
            ref={ref}
            minLength={minLength}
            disabled={disabled}
            className={classes}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (onChange) {
                onChange({
                  textareaName: e.target.name,
                  textareaValue: e.target.value,
                })
              }
            }}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            required={required}
            {...others}
          />
          {iconNameLeft && <Icon name={iconNameLeft} size='small' className='icon-left' />}
          {iconNameRight && <Icon name={iconNameRight} size='small' className='icon-right' />}
          {maxLength && <div className={counterClasses}>{`${value.length}/${maxLength?.toString()}`}</div>}
        </div>

        {help && <Text className={helpClasses}>{help}</Text>}
      </div>
    )
  },
)

Textarea.displayName = ComponentName.Textarea
export default Textarea
