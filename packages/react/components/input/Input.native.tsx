import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { Text, TextLevels } from '@/components/text'
import { isIOS } from '@/helpers/device.native'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { Align } from '@/objects/facets/Alignable'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { StatusState } from '@/objects/facets/Status'
import { useCallback, useEffect, useState, forwardRef } from 'react'
import {
  Keyboard,
  NativeSyntheticEvent,
  TextInput,
  TextInputSubmitEditingEventData,
  TouchableOpacity,
  View,
} from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Spacer, SpacerSize } from '@/components/spacer'
import {
  InputAutoCapitalize,
  InputKeyboardAppearance,
  InputKeyboardType,
  InputStatus,
  InputTextContentType,
  InputType,
} from '@/components/input/InputEnum'
import { InputNativeEvents, InputNativeRef, InputProps } from '@/components/input/InputProps'
import InputGauge from '@/components/input/gauge/InputGauge.native'
import { Theme } from '@/constants/theme'

export interface InputNativeProps extends InputProps, InputNativeEvents {}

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
 * @param onSubmit {(event: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => void} Called when the return key is pressed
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
const Input = forwardRef<InputNativeRef, InputNativeProps>(
  (
    {
      defaultValue,
      name,
      label,
      sample,
      onChange,
      onFocus,
      onBlur,
      disabled,
      status,
      help,
      placeholder,
      type,
      keyboardStyle,
      autoCapitalize,
      autoCorrect,
      autoCompleteType,
      textContentType,
      keyboardType,
      keyType,
      onSubmit,
      maxLength,
      testId,
      accessibilityLabel,
      iconNameLeft,
      iconNameRight,
      securityGauge,
      securityRules,
      validationRules,
      onIconClick,
      required,
      readOnly,
      formatPattern,
      ...others
    },
    ref,
  ): JSX.Element => {
    const inputTestId = testId ? testId : placeholder ? placeholder : 'NotSpecified'
    const inputAccessibilityLabel = accessibilityLabel ? accessibilityLabel : placeholder ? placeholder : 'NotSpecified'
    const inputIcon = new Map()
    const inputColor = getColorStyle(TrilogyColor.MAIN)
    inputIcon.set(InputStatus.SUCCESS, IconName.CHECK_CIRCLE)
    inputIcon.set(InputStatus.WARNING, IconName.EXCLAMATION_CIRCLE)
    inputIcon.set(InputStatus.ERROR, IconName.EXCLAMATION_CIRCLE)

    const [value, setValue] = useState<string>(defaultValue || '')
    const [email, setEmail] = useState<string>('')
    const [isFocused, setIsFocused] = useState(false)
    const [iconPassword, setIconPassword] = useState(IconName.EYE)
    const [isKeyboardVisible, setKeyboardVisible] = useState<null | boolean>(null)

    const handleChange = useCallback((text: string) => {
      setValue(text)
      setEmail('')
      const domain = text.split('@')?.[1]
      if (domain) {
        const domains = ['gmail.com', 'bbox.fr']
        domains.forEach((item) => {
          const domainSplit = domain.split('')
          const itemSplit = item.split('').slice(0, domainSplit.length)
          if (JSON.stringify(domainSplit) == JSON.stringify(itemSplit)) setEmail(item.slice(domain.length))
        })
      }
    }, [])

    const handleClick = () => {
      setValue(value + email)
      setEmail('')
    }

    const handleSubmit = (e: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => {
      onSubmit?.(e)
      type === InputType.EMAIL && handleClick()
    }

    useEffect(() => {
      let newVal = defaultValue || ''
      if (formatPattern) newVal = formatPattern(newVal)
      setValue(newVal)
    }, [defaultValue, placeholder, formatPattern])

    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true))
      const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false))

      return () => {
        keyboardDidHideListener.remove()
        keyboardDidShowListener.remove()
      }
    }, [])

    useEffect(() => {
      handleClick()
    }, [isKeyboardVisible])

    const hasIcon = iconNameLeft || iconNameRight || false

    const styles = memoStyles({
      input: {
        paddingLeft:
          (((iconNameLeft && isFocused) || (type === InputType.SEARCH && isFocused)) && 39) ||
          ((iconNameLeft || type === InputType.SEARCH) && 40) ||
          (!iconNameLeft && type !== InputType.SEARCH && isFocused && 9) ||
          10,
        paddingRight: ((iconNameRight || type === InputType.SEARCH) && 32) || 0,
        width: hasIcon && status ? '85%' : '95%',
        height: 46,
        color: disabled ? getColorStyle(TrilogyColor.DISABLED) : inputColor,
        ...(others as any)?.inputStyle,
      },
      help: {
        fontSize: 12,
        color:
          (status && status === 'success' && getColorStyle(StatusState.SUCCESS)) ||
          (status && status === 'warning' && getColorStyle(StatusState.WARNING)) ||
          (status && status === 'error' && getColorStyle(StatusState.ERROR)) ||
          (status && status === 'default' && inputColor) ||
          (disabled && getColorStyle(TrilogyColor.DISABLED)) ||
          inputColor,
        paddingLeft: 4,
        paddingTop: 2,
      },
      inputWrapper: {
        position: 'relative',
        justifyContent: 'center',
        alignSelf: 'stretch',
        backgroundColor: disabled ? getColorStyle(TrilogyColor.DISABLED_FADE) : getColorStyle(TrilogyColor.BACKGROUND),
        borderWidth: isFocused ? 2 : 1,
        borderRadius: Theme.radius.sm,
        borderColor:
          (status && status === 'success' && getColorStyle(StatusState.SUCCESS)) ||
          (status && status === 'warning' && getColorStyle(StatusState.WARNING)) ||
          (status && status === 'error' && getColorStyle(StatusState.ERROR)) ||
          (status && status === 'default' && inputColor) ||
          (isFocused && getColorStyle(TrilogyColor.MAIN)) ||
          getColorStyle(TrilogyColor.STROKE),
        height: 46,
        width: '100%',
        ...(others as any)?.wrapper,
      },
      inputContainer: {
        height: 46,
        width: 46,
        position: 'absolute',
        right: isFocused ? -1 : 0,
        justifyContent: 'center',
      },
      inputContainerLeft: {
        height: 46,
        width: 46,
        position: 'absolute',
        left: isFocused ? -1 : 0,
        justifyContent: 'center',
      },
      inputContainerRight: {
        height: 46,
        width: 46,
        position: 'absolute',
        right: isFocused ? -1 : 0,
        justifyContent: 'center',
      },
      inputIconLeft: {
        position: 'absolute',
        left: isFocused ? 9 : 10,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
      },
      text: {
        zIndex: -1,
        position: 'absolute',
        fontSize: 14,
        color: getColorStyle(TrilogyColor.BACKGROUND),
        bottom: isIOS ? 9 : 5,
        left: iconNameLeft ? (isIOS ? 38 : 37.5) : isIOS ? 8 : 7.5,
      },
      domain: {
        zIndex: 1,
        color: getColorStyle(TrilogyColor.NEUTRAL),
        fontSize: 13,
        height: '100%',
        marginTop: 3,
        marginBottom: isIOS ? 0 : -3,
      },
    })

    return (
      <View
        style={{ width: '100%', ...(others as any)?.wrapper }}
        accessible={!!inputAccessibilityLabel}
        accessibilityLabel={inputAccessibilityLabel}
        testID={inputTestId}
      >
        {label && (
          <>
            <Text typo={TypographyColor.TEXT_MAIN}>
              {label} {label && required && <Text typo={TypographyColor.TEXT_ERROR}>*</Text>}
            </Text>
            <Spacer size={SpacerSize.THREE} />
          </>
        )}

        {label && sample && (
          <>
            <Text level={TextLevels.THREE} typo={TypographyColor.TEXT_MAIN}>
              {sample}
            </Text>
            <Spacer size={SpacerSize.THREE} />
          </>
        )}

        <View testID='input-wrapper-id' style={styles.inputWrapper}>
          <TextInput
            ref={ref}
            testID='input-id'
            readOnly={readOnly}
            clearTextOnFocus={false}
            secureTextEntry={!!(type && type === InputType.PASSWORD && iconPassword === IconName.EYE)}
            value={value}
            editable={!disabled}
            maxLength={maxLength}
            autoCapitalize={autoCapitalize || InputAutoCapitalize.NONE}
            keyboardAppearance={keyboardStyle || InputKeyboardAppearance.DEFAULT}
            autoCorrect={autoCorrect || false}
            autoComplete={autoCompleteType}
            returnKeyType={keyType}
            textContentType={textContentType || InputTextContentType.NONE}
            keyboardType={keyboardType || InputKeyboardType.DEFAULT}
            onSubmitEditing={handleSubmit}
            onChangeText={(text: string) => {
              let formatted = text
              if (formatPattern) formatted = formatPattern(formatted)
              handleChange(formatted)
              if (onChange) {
                onChange({
                  inputName: (name && name) || '',
                  inputValue: formatted,
                  inputSelectionStart: null,
                })
              }
            }}
            onFocus={(e) => {
              setIsFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setIsFocused(false)
              onBlur?.(e)
            }}
            placeholder={placeholder}
            placeholderTextColor={
              disabled ? getColorStyle(TrilogyColor.DISABLED) : getColorStyle(TrilogyColor.FONT_PLACEHOLDER)
            }
            style={styles.input}
            {...others}
          />
          {type === 'email' && (
            <Text style={styles.text}>
              {value}
              <Text style={styles.domain}>{email}</Text>
            </Text>
          )}
          {hasIcon && type !== InputType.PASSWORD && type !== InputType.SEARCH && (
            <View style={styles.inputIconLeft}>
              <Icon
                align={Align.START}
                name={iconNameLeft as unknown as IconName}
                size={IconSize.SMALL}
                color={
                  (status && status === 'success' && StatusState.SUCCESS) ||
                  (status && status === 'warning' && StatusState.WARNING) ||
                  (status && status === 'error' && StatusState.ERROR) ||
                  (disabled && TrilogyColor.DISABLED) ||
                  TrilogyColor.MAIN
                }
              />
            </View>
          )}
          {hasIcon &&
            type !== InputType.SEARCH &&
            status &&
            status !== InputStatus.DEFAULT &&
            type !== InputType.PASSWORD && (
              <TouchableOpacity
                style={styles.inputContainer}
                activeOpacity={onIconClick ? 0.2 : 1}
                onPress={(e) => {
                  onIconClick?.({
                    inputName: (name && name) || '',
                    inputValue: value,
                    target: e,
                  })
                }}
              >
                <Icon
                  testId='icon-status-id'
                  align={Align.CENTER}
                  name={
                    (iconNameLeft as unknown as IconName) ||
                    (iconNameRight as unknown as IconName) ||
                    inputIcon.get(status).replace('tri-', '').replace('ui-', '')
                  }
                  size={IconSize.SMALL}
                  color={
                    (status && status === 'success' && StatusState.SUCCESS) ||
                    (status && status === 'warning' && StatusState.WARNING) ||
                    (status && status === 'error' && StatusState.ERROR) ||
                    (status && TrilogyColor.MAIN) ||
                    (disabled && TrilogyColor.DISABLED) ||
                    TrilogyColor.MAIN
                  }
                />
              </TouchableOpacity>
            )}
          {iconNameRight &&
            !iconNameLeft &&
            type !== InputType.SEARCH &&
            type !== InputType.PASSWORD &&
            (!status || status === InputStatus.DEFAULT) && (
              <TouchableOpacity
                style={styles.inputContainerRight}
                activeOpacity={onIconClick ? 0.2 : 1}
                onPress={(e) => {
                  onIconClick?.({
                    inputName: (name && name) || '',
                    inputValue: value,
                    target: e,
                  })
                }}
              >
                <Icon
                  testId='icon-right-id'
                  align={Align.CENTER}
                  name={iconNameRight as unknown as IconName}
                  size={IconSize.SMALL}
                  color={(disabled && TrilogyColor.DISABLED) || TrilogyColor.MAIN}
                />
              </TouchableOpacity>
            )}
          {type === InputType.PASSWORD && (
            <>
              {iconNameLeft && (
                <View style={[{ paddingLeft: 10 }, styles.inputContainerLeft]}>
                  <Icon name={iconNameLeft} />
                </View>
              )}
              <TouchableOpacity
                style={styles.inputContainerRight}
                onPress={() => {
                  onIconClick?.({
                    inputName: (name && name) || '',
                    inputValue: value,
                  })
                  if (iconPassword === IconName.EYE) {
                    setIconPassword(IconName.EYE_SLASH)
                  } else {
                    setIconPassword(IconName.EYE)
                  }
                }}
              >
                <Icon
                  testId='password-id'
                  align={Align.CENTER}
                  name={iconPassword}
                  size={IconSize.SMALL}
                  color={
                    (status && status === 'success' && StatusState.SUCCESS) ||
                    (status && status === 'warning' && StatusState.WARNING) ||
                    (status && status === 'error' && StatusState.ERROR) ||
                    (status && status === 'default' && TrilogyColor.MAIN) ||
                    (disabled && TrilogyColor.DISABLED) ||
                    TrilogyColor.MAIN
                  }
                />
              </TouchableOpacity>
            </>
          )}
          {type === InputType.SEARCH && !status && (
            <>
              <View style={styles.inputContainerLeft}>
                <Icon
                  align={Align.CENTER}
                  name={IconName.SEARCH}
                  size={IconSize.SMALL}
                  color={disabled ? TrilogyColor.DISABLED : TrilogyColor.NEUTRAL}
                />
              </View>
              {value.length > 0 && (
                <TouchableOpacity
                  testID='search-id'
                  style={styles.inputContainerRight}
                  onPressIn={() => {
                    onChange?.({
                      inputName: (name && name) || '',
                      inputValue: '',
                      inputSelectionStart: null,
                    })
                    onIconClick?.({
                      inputName: (name && name) || '',
                      inputValue: '',
                    })
                    setValue('')
                  }}
                >
                  <Icon
                    align={Align.CENTER}
                    name={IconName.TIMES_CIRCLE}
                    size={IconSize.SMALL}
                    color={disabled ? TrilogyColor.DISABLED : TrilogyColor.NEUTRAL}
                  />
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
        {help && typeof help === 'string' ? (
          <Text testId='help-id' style={styles.help}>
            {help}
          </Text>
        ) : (
          help
        )}
        {type === InputType.PASSWORD && securityGauge && (
          <InputGauge securityRules={securityRules} validationRules={validationRules} inputValue={value} />
        )}
      </View>
    )
  },
)

Input.displayName = ComponentName.Input

export default Input
