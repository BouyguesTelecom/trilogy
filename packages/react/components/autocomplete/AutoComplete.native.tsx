import { useEffect, useMemo, useState, BaseSyntheticEvent, FocusEvent as ReactFocusEvent, forwardRef } from 'react'
import { Keyboard, StyleSheet, View } from 'react-native'

import Input from '@/components/input/Input.native'
import { InputChangeEventNative } from '@/components/input/InputProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { AutocompleteNativeRef, AutoCompletePropsNative } from '@/components/autocomplete/AutoCompleteProps'
import { defaultMatching, getLabel } from '@/components/autocomplete/Autocomplete.helpers'
import AutoCompleteMenuNative from '@/components/autocomplete/menu/AutoCompleteMenu.native'
import { debounce } from '@/components/autocomplete/utils'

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
const AutoComplete = forwardRef<AutocompleteNativeRef, AutoCompletePropsNative>(
  (
    {
      value,
      data,
      onChange,
      displayMenu,
      onItemSelected,
      iconNameLeft,
      iconNameRight,
      placeholder,
      matching = defaultMatching,
      getSuggestions,
      debounceSuggestionsTimeout,
      onFocus,
      testId,
      status,
      onBlur,
      disabled,
      onIconClick,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [valueInput, setValueInput] = useState<string>(value ?? '')
    const [suggestions, setSuggestions] = useState(data ?? [])
    const [isOpenMenu, setIsOpenMenu] = useState<boolean>(displayMenu ?? false)

    const updateSuggestions = async (valueInput: string) => {
      if (getSuggestions) {
        const suggestions = await getSuggestions(valueInput)
        suggestions && setSuggestions(suggestions)
        setIsOpenMenu(Boolean(suggestions?.length))
      } else if (matching && data.length) {
        const suggestions = matching(data, valueInput)
        setSuggestions(suggestions)
        setIsOpenMenu(Boolean(suggestions.length))
      }
    }
    const updateSuggestionsFn = useMemo(() => {
      return debounceSuggestionsTimeout ? debounce(updateSuggestions, debounceSuggestionsTimeout) : updateSuggestions
    }, [debounceSuggestionsTimeout])

    useEffect(() => {
      updateSuggestionsFn(valueInput)
    }, [valueInput])

    useEffect(() => {
      setValueInput(value || '')
    }, [value])

    const onTextChanged = async (e: InputChangeEventNative) => {
      const { inputValue, inputName, inputSelectionStart } = e
      setValueInput(inputValue)
      if (onChange) {
        onChange({
          inputName,
          inputValue,
          inputSelectionStart,
        })
      }
    }

    const handleSelectItem = (item: string) => {
      setValueInput(getLabel(item))
      setIsOpenMenu(false)
      Keyboard.dismiss()
      if (onItemSelected && (data || suggestions)) {
        onItemSelected({
          value: item,
          index: (data.length ? data : suggestions).indexOf(item),
        })
      }
    }

    const handleFocus = (event: ReactFocusEvent | BaseSyntheticEvent) => {
      setIsOpenMenu(true)
      if (onFocus) onFocus(event)
    }

    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setIsOpenMenu(true))
      const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setIsOpenMenu(false))

      return () => {
        keyboardDidHideListener.remove()
        keyboardDidShowListener.remove()
      }
    }, [])

    return (
      <View style={styles.autoComplete} ref={ref}>
        <View>
          <Input
            status={status}
            testId={testId}
            placeholder={placeholder}
            type='text'
            iconNameLeft={iconNameLeft}
            iconNameRight={iconNameRight}
            value={valueInput}
            onChange={onTextChanged}
            onFocus={handleFocus}
            onBlur={onBlur}
            disabled={disabled}
            onClick={onIconClick}
            {...others}
          />
        </View>
        {isOpenMenu && <AutoCompleteMenuNative suggestions={suggestions} handleSelectItem={handleSelectItem} />}
      </View>
    )
  },
)

const styles = StyleSheet.create({
  autoComplete: {
    position: 'relative',
  },
})

AutoComplete.displayName = ComponentName.AutoComplete

export default AutoComplete
