import clsx from 'clsx'
import { FocusEvent, useEffect, useState, ForwardedRef, KeyboardEvent as ReactKeyboardEvent, Ref, forwardRef } from 'react'

import { Input } from '@/components/input'
import { InputAutoCompleteType } from '@/components/input/InputEnum'
import { InputChangeEventWeb, InputKeyboardEvent } from '@/components/input/InputProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import { ComponentName } from '@/components/enumsComponentsName'
import { AutoCompletePropsWeb, AutocompleteRef, Item } from '@/components/autocomplete/AutoCompleteProps'
import { defaultMatching, getLabel } from '@/components/autocomplete/Autocomplete.helpers'
import AutoCompleteItem from '@/components/autocomplete/item'
import AutoCompleteMenu from '@/components/autocomplete/menu'
import { debounce } from '@/components/autocomplete/utils'

const AutoCompleteRef = <T extends string | Item<unknown> = string>(
  {
    defaultValue,
    value,
    classNameMenu,
    absoluteMenu,
    fullwidthMenu,
    placeholder,
    data,
    status,
    onBlur,
    onChange,
    name,
    matching = defaultMatching,
    displayMenu,
    onItemSelected,
    iconNameLeft,
    iconNameRight,
    disabled,
    children,
    accessibilityLabel,
    onIconClick,
    getSuggestions,
    debounceSuggestionsTimeout,
    onFocus,
    id,
    loading,
    testId,
    ...others
  }: AutoCompletePropsWeb<T>,
  ref: Ref<HTMLInputElement>,
): JSX.Element => {
  const { styled } = useTrilogyContext()

  const [itemSelected, setItemSelected] = useState<T | null>(null)
  const [_inputValue, setInputValue] = useState<string>(value ?? '')
  const [activeItem, setActiveItem] = useState<number>(0)
  const [isAutocompleteMenuVisible, setIsAutocompleteMenuVisible] = useState<boolean>(displayMenu || false)
  const [search, setSearch] = useState<T[]>([])

  const autocompleteClasses = hashClass(styled, clsx(is('autocomplete'), is('active')))
  const autocompleteContainerClasses = hashClass(styled, clsx(is('autocomplete-container')))

  useEffect(() => {
    setInputValue(value || '')
  }, [value])

  useEffect(() => {
    setActiveItem(0)
    if (data?.length) {
      if (matching) {
        setSearch(matching(data, _inputValue))
      }
    }
    if (itemSelected && getLabel(itemSelected) !== _inputValue) {
      setItemSelected(null)
    }
  }, [_inputValue])

  useEffect(() => {
    setSearch(matching(data, _inputValue))
  }, [data])

  const handleChangeInputValue = (e: InputChangeEventWeb) => {
    if (onChange) {
      onChange({
        inputName: name || '',
        inputValue: e.inputValue,
        inputSelectionStart: null,
        target: e.target,
        event: e,
      })
    }
    if (e.inputValue.startsWith('/') && e.inputValue.endsWith('/')) {
      try {
        const pattern = e.inputValue.substring(1, e.inputValue.lastIndexOf('/'))
        setInputValue(new RegExp(pattern, 'i').source)
      } catch (error) {
        setInputValue(e.inputValue)
      }
    } else {
      setInputValue(e.inputValue)
    }
  }

  const getSuggestionsHandler = async (e: InputChangeEventWeb) => {
    setIsAutocompleteMenuVisible(true)
    if (getSuggestions) {
      const data = await getSuggestions(e.inputValue)
      setSearch(data)
    } else if (matching && data) {
      setSearch(matching(data, e.inputValue))
    }
  }

  const onInputChange = debounceSuggestionsTimeout
    ? debounce(getSuggestionsHandler, debounceSuggestionsTimeout)
    : getSuggestionsHandler

  const suggestionSelected = (value: T, data: T[], search: T[]) => {
    setIsAutocompleteMenuVisible(false)
    setInputValue(getLabel(value))
    setItemSelected(value)
    if (data || search) {
      if (onItemSelected) {
        onItemSelected({
          value: value,
          index: value ? (data.length ? data : search).indexOf(value) : -1,
        })
      }
    }
  }

  const handleKeyPress = (e: InputKeyboardEvent) => {
    switch (e.inputKeyCode) {
      case 38:
        if (activeItem === 0) return
        setActiveItem(activeItem - 1)
        break
      case 40:
        if (activeItem === search.length - 1) return
        setActiveItem(activeItem + 1)
        break
      case 13:
        if (search[activeItem] != null) {
          suggestionSelected(search[activeItem], data, search)
        }
        break
      default:
    }
  }

  const handleFocus = (event: FocusEvent<HTMLInputElement, Element>) => {
    setIsAutocompleteMenuVisible(true)
    if (onFocus) onFocus(event)
  }

  return (
    <div className={autocompleteContainerClasses}>
      <Input
        id={id}
        ref={ref}
        defaultValue={defaultValue}
        accessibilityLabel={accessibilityLabel}
        iconNameLeft={iconNameLeft}
        iconNameRight={iconNameRight}
        placeholder={placeholder}
        {...(name ? { name: name } : {})}
        type='text'
        status={status}
        autoCompleteType={InputAutoCompleteType.OFF}
        disabled={disabled}
        onBlur={(e: FocusEvent<HTMLInputElement, Element>) => {
          setTimeout(() => setIsAutocompleteMenuVisible(false), 250)
          if (onBlur) onBlur(e)
        }}
        onFocus={handleFocus}
        onKeyUp={handleKeyPress}
        value={_inputValue}
        onChange={(event: InputChangeEventWeb) => {
          handleChangeInputValue(event)
          onInputChange(event)
        }}
        onIconClick={onIconClick}
        loading={loading}
        data-testid={testId}
        {...{ onKeyDown: (e: ReactKeyboardEvent) => e.key === 'Enter' && e.preventDefault(), ...others }}
      />

      {isAutocompleteMenuVisible && (
        <div className={autocompleteClasses}>
          {search.length > 0 && (
            <AutoCompleteMenu
              absolute={absoluteMenu}
              fullwidth={fullwidthMenu}
              className={classNameMenu}
              testId={`${testId}-menu`}
            >
              {search.map((item, i) => (
                <AutoCompleteItem<T>
                  active={activeItem === i}
                  key={i}
                  item={item}
                  testId={`${testId}-item`}
                  suggestionSelected={(v: T) => suggestionSelected(v, data, search)}
                >
                  {children ? children(item) : getLabel(item)}
                </AutoCompleteItem>
              ))}
            </AutoCompleteMenu>
          )}
        </div>
      )}
    </div>
  )
}

AutoCompleteRef.displayName = ComponentName.AutoComplete

/**
 * AutoComplete Component
 * Text input that suggests matching items from a list while the user types.
 * @param data {T[]} Items to suggest (strings or `{ label, data }` items)
 * @param label {string} Label of the input
 * @param sample {string} Sample text displayed below the label (Native: only displayed when `label` is set)
 * @param placeholder {string} Placeholder of the input
 * @param help {string | ReactNode} Help displayed below the input
 * @param iconNameLeft {IconName | IconNameValues} Icon displayed on the left of the input
 * @param iconNameRight {IconName | IconNameValues} Icon displayed on the right of the input
 * @param status {InputStatus | InputStatusValues} Input status (SUCCESS|WARNING|DANGER|ERROR|DEFAULT)
 * @param type {InputType | InputTypeValues} Input type (TEXT|NUMBER|PASSWORD|SEARCH|DATE|DATETIME_LOCAL|EMAIL). Default: text
 * @param value {string} Controlled value of the input
 * @param defaultValue {string} No effect: the input is always controlled by `value`
 * @param name {string} Name of the input, used as `inputName` of the `onChange` event (Web: also set as the `name` attribute)
 * @param disabled {boolean} Disables the input
 * @param readOnly {boolean} Makes the input read only
 * @param required {boolean} Marks the input as required and shows an asterisk next to the label
 * @param maxLength {number} Maximum length of the input value
 * @param autoCapitalize {InputAutoCapitalize | InputAutoCapitalizeValues} Auto capitalization (NONE|SENTENCES|WORDS|CHARACTERS). Native default: NONE
 * @param autoCorrect {any} Auto-correction of the input (Web: `on` or `off` forwarded to the input element; Native: boolean, default: false)
 * @param autoCompleteType {InputAutoCompleteType | InputAutoCompleteTypeValues} Autocomplete hint of the input. Web default: OFF
 * @param formatPattern {(value: string) => string} Custom formatter called on every value change
 * @param securityGauge {boolean} Shows a security gauge when `type` is PASSWORD
 * @param validationRules {IValidationRules} Validation rules of the security gauge
 * @param securityRules {ISecurityRules[]} Security rules of the security gauge
 * @param displayMenu {boolean} Initial visibility of the suggestions menu. Default: false
 * @param matching {(data: T[], value: string) => T[]} Custom matching function. Default: case-insensitive match of every word of the input
 * @param getSuggestions {(search: string) => Promise<T[]>} Async suggestions provider, replaces `matching` when set
 * @param debounceSuggestionsTimeout {number} Debounce delay in ms before suggestions are computed
 * @param onChange {(event: InputChangeEventWeb | InputChangeEventNative) => void} Called when the input value changes (Web: event is InputChangeEventWeb; Native: InputChangeEventNative)
 * @param onFocus {(event: FocusEvent<HTMLInputElement> | BaseSyntheticEvent) => void} Called when the input gets focus, the menu is then displayed
 * @param onBlur {(event: FocusEvent<HTMLInputElement> | unknown) => void} Called when the input loses focus (Web: the menu is hidden 250 ms later)
 * @param onSubmit {(event: NativeSyntheticEvent<TextInputSubmitEditingEventData> | FormEvent<HTMLInputElement>) => void} Called when the input is submitted (Web: `onSubmit` of the input element; Native: submit key pressed)
 * @param onItemSelected {(event: ItemSelectedEvent<T | null>) => void} Called with the selected item and its index in `data`, or in the suggestions when `data` is empty
 * @param accessibilityLabel {string} Accessibility label of the input (Web: `aria-label`, only when `label` is not set; Native: `accessibilityLabel`, default: the placeholder)
 * @param testId {string} Test id of the input (Web: `data-testid`, the menu and items get the `-menu` and `-item` suffixes; Native: `testID`, default: the placeholder)
 * @param id {string} Custom id attribute of the input
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {(item: T) => ReactNode} Custom renderer of a suggestion item. Default: the item label
 * @param classNameMenu {string} Additional CSS classes of the menu
 * @param absoluteMenu {boolean} Absolute position of the menu
 * @param fullwidthMenu {boolean} Full width of the menu
 * @param loading {boolean} Shows the input loading state
 * @param focused {boolean} Focus state of the input
 * @param forceControl {boolean} Prevents the input from updating its own internal value on change
 * @param minLength {number} Minimum length of the input value
 * @param min {string | number} Minimum value of the input
 * @param max {string | number} Maximum value of the input
 * @param step {string | number} Step of the input value
 * @param onStatusChange {(status: InputStatus | InputStatusValues) => void} Called with the new status when it changes
 * @param customValidator {(value: string) => InputStatus | InputStatusValues} Returns the status of the value once the input has been touched
 * @param patternValidator {RegExp} Status is SUCCESS when the value matches, ERROR otherwise; `customValidator` takes precedence
 * @param onIconClick {(event: InputClickEvent) => void} Called when an input icon is clicked
 * @param onMouseEnter {(event: ReactMouseEvent) => void} Called when the mouse enters the input
 * @param onMouseLeave {(event: ReactMouseEvent) => void} Called when the mouse leaves the input
 * @param className {string} Additional CSS classes (applied to the input field wrapper)
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param keyboardStyle {InputKeyboardAppearance | InputKeyboardAppearanceValues} Keyboard appearance (DEFAULT|LIGHT|DARK). Default: DEFAULT
 * @param textContentType {InputTextContentType | InputTextContentTypeValues} Content type hint given to the keyboard and the system. Default: NONE
 * @param keyboardType {InputKeyboardType | InputKeyboardTypeValues} Keyboard type. Default: DEFAULT
 * @param keyType {KeyType} Return key type of the keyboard (done|go|next|search|send|none|default)
 */
const AutoComplete = forwardRef(AutoCompleteRef) as <T>(
  props: AutoCompletePropsWeb<T> & { ref?: ForwardedRef<AutocompleteRef> },
) => JSX.Element

export default AutoComplete
