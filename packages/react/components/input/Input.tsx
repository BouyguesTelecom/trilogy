import translation from '@trilogy-ds/locales/lib/input'
import clsx from 'clsx'
import {
  useCallback,
  useEffect,
  useId,
  useState,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  forwardRef,
} from 'react'
import { Text, TextLevels, TextMarkup } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { Accessibility } from '@/objects/facets/Accessibility'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { has, is } from '@/services/classify'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor, IconName, IconNameValues, IconSize } from '@/components/icon'
import { InputStatus, InputStatusValues, InputType, InputTypeValues } from '@/components/input/InputEnum'
import { InputProps, InputRef, InputWebEvents } from '@/components/input/InputProps'
import InputGauge from '@/components/input/gauge/InputGauge'

export interface InputProp extends Accessibility, InputProps, InputWebEvents {}

interface IconWrapper {
  className?: string
  name: IconName | IconNameValues
  color?: IconColor
  onPress?: () => void
  closeIconSearch?: boolean
  srOnly?: string
  showPassword?: boolean
}

/**
 * Input Component
 * Text input field with label, help text, status, icons and an optional password security gauge.
 * @param label {string} Label displayed above the input. Web: when set, `accessibilityLabel` is not applied.
 * @param sample {string} Sample text displayed below the label. Native: only displayed when `label` is set.
 * @param help {string | ReactNode} Help text displayed below the input (a string is rendered as styled text, a node as is)
 * @param placeholder {string} Placeholder text. Native: also the default of `testId` and `accessibilityLabel`.
 * @param type {InputType | InputTypeValues} Input type (TEXT|NUMBER|PASSWORD|SEARCH|DATE|DATETIME_LOCAL|EMAIL, plus any HTML input type on Web). Web default: TEXT. PASSWORD adds a show/hide toggle, SEARCH a search icon, EMAIL on Native suggests the domain (`gmail.com`, `bbox.fr`).
 * @param status {InputStatus | InputStatusValues} Status style (SUCCESS|WARNING|ERROR|DEFAULT, DANGER is deprecated). Native: DANGER is not styled.
 * @param iconNameLeft {IconName | IconNameValues} Icon displayed on the left of the input
 * @param iconNameRight {IconName | IconNameValues} Icon displayed on the right of the input. Web: hidden while `loading` or when `type` is PASSWORD. Native: only displayed when `iconNameLeft` is not set and no status is shown.
 * @param name {string} Input name, sent back in event payloads (`inputName`). Web: also the `name` attribute.
 * @param defaultValue {string} Initial value
 * @param value {string} Controlled value. Native: forwarded to the text input and overrides the internal value.
 * @param disabled {boolean} Disables the input
 * @param readOnly {boolean} Makes the input read only
 * @param required {boolean} Marks the input as required (asterisk after the label, plus the `required` attribute on Web)
 * @param maxLength {number} Maximum number of characters
 * @param autoCapitalize {InputAutoCapitalize | InputAutoCapitalizeValues} Auto capitalization (NONE|SENTENCES|WORDS|CHARACTERS). Native default: NONE. Web: always `off` when `type` is PASSWORD.
 * @param autoCompleteType {InputAutoCompleteType | InputAutoCompleteTypeValues} Autofill hint passed as `autoComplete`
 * @param formatPattern {(value: string) => string} Formats the value on every change and the initial value
 * @param securityGauge {boolean} Displays a security gauge below a PASSWORD input
 * @param securityRules {ISecurityRules[]} Rules checked by the security gauge (label, regex, optional data attributes)
 * @param validationRules {IValidationRules} Deprecated predefined rules (length, number, uppercase, lowercase, specialChars) checked by the security gauge. Use `securityRules` instead.
 * @param onChange {(event: InputChangeEventWeb) => void} Called on every change. Web: payload `{ inputName, inputValue, inputSelectionStart, target, event }`. Native: `(event: InputChangeEventNative) => void` with payload `{ inputName, inputValue, inputSelectionStart }` (`inputSelectionStart` is always `null`).
 * @param onFocus {(event) => void} Called on focus. Web: `FocusEventHandler<HTMLInputElement>`. Native: `(event: BaseSyntheticEvent) => void`.
 * @param onBlur {(event) => void} Called on blur. Web: `FocusEventHandler<HTMLInputElement>`. Native: `(event: unknown) => void`.
 * @param onIconClick {(event: InputClickEvent) => void} Called when an icon is pressed, with `{ inputName, inputValue, target }`. Web: `inputName` is the icon name. Native: also called on the password toggle and the search clear button (without `target`).
 * @param accessibilityLabel {string} Accessibility label. Web: `aria-label`, only when `label` is not set. Native: set on the root view, default `placeholder` then `NotSpecified`.
 * @param testId {string} Test id. Web: `data-testid` on the input. Native: `testID` on the root view, default `placeholder` then `NotSpecified`.
 * @param id {string} Custom id attribute. Web: also linked to the label, auto-generated by default.
 * @param onSubmit {(event: FormEvent<HTMLInputElement>) => void} Called when the return key is pressed
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param loading {boolean} Displays a loader and hides the right icons
 * @param focused {boolean} Focus state used to trigger the validators once the input was focused then blurred. It does not move the DOM focus.
 * @param forceControl {boolean} Does not update the internal value on change, so the value only follows the `value` prop
 * @param minLength {number} Minimum number of characters
 * @param min {string | number} Minimum value (number and date types)
 * @param max {string | number} Maximum value (number and date types)
 * @param step {string | number} Step of the value (number and date types)
 * @param patternValidator {RegExp} Regex used to set the status (SUCCESS or ERROR) once the input was focused then blurred. Used only when `customValidator` is not set.
 * @param customValidator {(value: string) => InputStatus | InputStatusValues} Function returning the status once the input was focused then blurred. Takes precedence over `patternValidator`.
 * @param onStatusChange {(status: InputStatus | InputStatusValues) => void} Called when the status changes, and once on mount with the initial status
 * @param onClick {(event: InputClickEvent) => void} Called on click with `{ inputName, inputValue, target }`
 * @param onKeyUp {(event: InputKeyboardEvent) => void} Called on key up with `{ inputName, inputValue, inputKeyCode, target, preventDefault }`
 * @param onKeyPress {(event: InputKeyboardEvent) => void} Called on key press with `{ inputName, inputValue, inputKeyCode, target, preventDefault }`
 * @param onMouseEnter {(event: ReactMouseEvent) => void} Called when the mouse enters the input
 * @param onMouseLeave {(event: ReactMouseEvent) => void} Called when the mouse leaves the input
 * @param className {string} Additional CSS classes, applied on the field wrapper
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param keyboardStyle {InputKeyboardAppearance | InputKeyboardAppearanceValues} Keyboard appearance (DEFAULT|LIGHT|DARK). Default: DEFAULT.
 * @param autoCorrect {boolean} Enables auto correction. Default: false.
 * @param textContentType {InputTextContentType | InputTextContentTypeValues} Content type hint for the system keyboard and autofill. Default: NONE.
 * @param keyboardType {InputKeyboardType | InputKeyboardTypeValues} Keyboard type. Default: DEFAULT.
 * @param keyType {KeyType} Return key type (done|go|next|search|send|none|default)
 */
const Input = forwardRef<InputRef, InputProp>(
  (
    {
      forceControl,
      label,
      sample,
      className,
      id = useId(),
      disabled,
      onChange,
      onKeyPress,
      onKeyUp,
      onIconClick,
      onClick,
      onFocus,
      onBlur,
      patternValidator,
      onMouseEnter,
      onMouseLeave,
      name,
      placeholder,
      type = InputType.TEXT,
      defaultValue,
      value,
      loading,
      focused,
      status,
      help,
      onStatusChange,
      customValidator,
      onSubmit,
      minLength,
      maxLength,
      accessibilityLabel,
      autoCompleteType,
      iconNameLeft,
      iconNameRight,
      securityGauge,
      validationRules,
      securityRules,
      required,
      readOnly,
      autoCapitalize,
      testId,
      formatPattern,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const idHelp = useId()
    const idSample = useId()

    const inputIcon = new Map()
    inputIcon.set(InputStatus.SUCCESS, IconName.CHECK_CIRCLE)
    inputIcon.set(InputStatus.WARNING, IconName.EXCLAMATION_CIRCLE)
    inputIcon.set(InputStatus.ERROR, IconName.EXCLAMATION_CIRCLE)

    const [_value, setValue] = useState<string>(defaultValue ?? '')
    const [isFocused, setIsFocused] = useState<boolean>(focused ?? false)
    const [isDirty, setIsDirty] = useState<boolean>(false)
    const [isTouched, setIsTouched] = useState<boolean>(false)
    const [localStatus, setLocalStatus] = useState<InputStatus | InputStatusValues>(status || InputStatus.DEFAULT)
    const [inputType, setInputType] = useState<InputType | InputTypeValues>(type)
    const [isShowPwd, setIsShowPwd] = useState<boolean>(false)

    const helpClasses = clsx('help', localStatus && is(localStatus))
    const loader = hashClass(styled, clsx(is('searching')))
    const inputLabelClasses = hashClass(styled, 'input-label')
    const iconTimesClasses = hashClass(styled, clsx(is('justified-self')))
    const srOnlyClasses = hashClass(styled, clsx('sr-only'))
    const classes = hashClass(styled, clsx('input', localStatus && is(localStatus)))
    const wrapperClasses = hashClass(
      styled,
      clsx('field', className, type === InputType.PASSWORD && securityGauge && has('gauge')),
    )

    const hasIcon = iconNameLeft || iconNameRight

    const controlClasses = hashClass(
      styled,
      clsx('control', {
        [has('icons-right')]: hasIcon ?? (iconNameRight || type === InputType.PASSWORD),
        [has('icons-left')]: iconNameLeft || type === InputType.SEARCH,
      }),
    )

    const onPressKey = useCallback((e: ReactKeyboardEvent) => {
      const target = e.target as HTMLInputElement
      return {
        inputName: target.name,
        inputValue: target.value,
        inputKeyCode: e.keyCode,
        target,
        event: e,
        preventDefault: () => e.preventDefault(),
      }
    }, [])

    const IconWrapper = useCallback(
      ({ className, name, color, closeIconSearch, onPress, srOnly, showPassword }: IconWrapper) => {
        const Markup = showPassword ? 'button' : 'div'
        return (
          <Markup
            {...(showPassword && { 'data-show-pwd': true, type: 'button' })}
            onClick={(e) => {
              onPress && onPress()
              if (onIconClick) {
                onIconClick({ inputName: name ?? '', inputValue: _value, target: e.target })
              }
            }}
          >
            <Icon className={className} name={name} size={IconSize.SMALL} color={color} />
            {_value && _value.length > 0 && closeIconSearch && (
              <Icon
                onClick={() => setValue('')}
                className={iconTimesClasses}
                name={IconName.TIMES_CIRCLE}
                size={IconSize.SMALL}
              />
            )}
            {showPassword && srOnly && <span className={srOnlyClasses}>{srOnly}</span>}
          </Markup>
        )
      },
      [_value, styled],
    )

    const validator =
      !customValidator && patternValidator
        ? (value: string) => (patternValidator.test(value) ? InputStatus.SUCCESS : InputStatus.ERROR)
        : customValidator

    useEffect(() => {
      let newVal = value ?? defaultValue ?? ''
      if (formatPattern) newVal = formatPattern(newVal)
      setValue(newVal)
    }, [value, defaultValue, formatPattern])

    useEffect(() => {
      setIsFocused(focused ?? false)
    }, [focused])

    useEffect(() => {
      if (isFocused) setIsDirty(true)
      else if (isDirty) setIsTouched(true)
    }, [isFocused, isDirty])

    useEffect(() => {
      if (!validator || !isTouched) return
      setLocalStatus(validator(_value))
    }, [isFocused, isTouched])

    useEffect(() => {
      setLocalStatus(status || InputStatus.DEFAULT)
    }, [status])

    useEffect(() => {
      if (onStatusChange) onStatusChange(localStatus)
    }, [localStatus])

    return (
      <div className={wrapperClasses} data-has-gauge={securityGauge ? true : undefined}>
        {label && (
          <label className={inputLabelClasses} htmlFor={id}>
            {label}{' '}
            {required && (
              <Text markup={TextMarkup.SPAN} typo={TypographyColor.TEXT_ERROR}>
                *
              </Text>
            )}
          </label>
        )}
        {sample && (
          <Text className='input-sample' level={TextLevels.TWO} id={idSample}>
            {sample}
          </Text>
        )}
        <div className={controlClasses}>
          <input
            data-testid={testId}
            aria-describedby={type === 'password' && help ? `${idHelp} ${idSample}` : undefined}
            id={id}
            required={required}
            readOnly={readOnly}
            {...others}
            aria-label={!label ? accessibilityLabel : undefined}
            type={inputType}
            className={classes}
            value={value}
            defaultValue={defaultValue}
            name={name}
            onSubmit={onSubmit}
            autoCapitalize={type === InputType.PASSWORD ? 'off' : autoCapitalize || undefined}
            ref={ref}
            disabled={disabled}
            minLength={minLength}
            maxLength={maxLength}
            autoComplete={autoCompleteType}
            onKeyUp={(e: ReactKeyboardEvent) => onKeyUp && onKeyUp(onPressKey(e))}
            onKeyPress={(e: ReactKeyboardEvent) => onKeyPress && onKeyPress(onPressKey(e))}
            onMouseEnter={(e) => onMouseEnter?.(e)}
            onMouseLeave={(e) => onMouseLeave?.(e)}
            placeholder={placeholder}
            onClick={(e: ReactMouseEvent<Element>) => {
              const target = e.target as HTMLFormElement
              if (onClick) {
                onClick({
                  inputName: target.name,
                  inputValue: target.value,
                  target: target,
                })
              }
            }}
            onChange={(e) => {
              let formatted = e.target.value
              if (formatPattern) formatted = formatPattern(formatted)
              // --- solution to prevent cursor jump ---
              if (
                inputType !== InputType.DATE &&
                inputType !== InputType.DATETIME_LOCAL &&
                inputType !== InputType.NUMBER &&
                inputType !== InputType.EMAIL
              ) {
                const caret = e.target.selectionStart
                const element = e.target
                window.requestAnimationFrame(() => {
                  if (!formatPattern) {
                    element.selectionStart = caret
                    element.selectionEnd = caret
                  }
                })
              }
              // ---------------------------------------

              if (!forceControl) setValue(formatted)
              if (onChange) {
                onChange({
                  inputName: e.target.name,
                  inputValue: formatted,
                  inputSelectionStart: e.target.selectionStart,
                  target: e.target,
                  event: e,
                })
              }
            }}
            onFocus={(e) => {
              onFocus?.(e)
              setIsFocused(true)
            }}
            onBlur={(e) => {
              onBlur?.(e)
              setIsFocused(false)
            }}
          />
          {hasIcon && !localStatus && !loading && iconNameLeft && <IconWrapper name={iconNameLeft} />}

          {(iconNameLeft || type === InputType.SEARCH) && (
            <IconWrapper className='icon-left' name={iconNameLeft || IconName.SEARCH} />
          )}

          {iconNameRight && !loading && type !== InputType.PASSWORD && (
            <IconWrapper className='icon-right' name={iconNameRight} />
          )}

          {!loading && type === InputType.PASSWORD && (
            <IconWrapper
              showPassword
              srOnly={!isShowPwd ? translation.showPassword : translation.hidePassword}
              className='icon-right'
              name={isShowPwd ? IconName.EYE_SLASH : IconName.EYE}
              onPress={() => {
                if (inputType === InputType.PASSWORD) {
                  setInputType(InputType.TEXT)
                  setIsShowPwd(true)
                } else {
                  setInputType(InputType.PASSWORD)
                  setIsShowPwd(false)
                }
              }}
            />
          )}
          {loading && <span className={loader} />}
        </div>
        {help && typeof help === 'string' ? (
          <Text className={helpClasses} id={idHelp}>
            {help}
          </Text>
        ) : (
          help
        )}

        {securityGauge && type === InputType.PASSWORD && (
          <InputGauge
            validationRules={validationRules}
            securityRules={securityRules}
            styled={styled}
            inputValue={_value}
          />
        )}
      </div>
    )
  },
)

Input.displayName = ComponentName.Input
export default Input
