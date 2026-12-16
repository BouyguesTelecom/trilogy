import { forwardRef, useEffect, useState } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { SelectContext } from '@/components/select/context'
import { SelectedValue, SelectProps, SelectRef } from '@/components/select/SelectProps'
import { SelectDynamic, SelectNative } from '@/components/select/web'

/**
 * Select Component
 * Field to pick one or several options among a list of SelectOption children.
 * @param children {ReactNode} SelectOption elements of the list
 * @param label {string} Label displayed above the field
 * @param sample {string} Sample text displayed below the label
 * @param help {string} Help text displayed below the field
 * @param placeholder {string} Placeholder text. Web: only with `custom` or `multiple`
 * @param iconName {IconName | IconNameValues} Icon displayed on the left of the field
 * @param status {SelectStatus | SelectStatusValues} Status style (SUCCESS|ERROR)
 * @param selected {SelectedValue} Selected value(s): a string, a number or an array of values
 * @param disabled {boolean} Disables the select
 * @param multiple {boolean} Allows selecting several options (uses the custom dropdown on Web)
 * @param required {boolean} Marks the field as required (asterisk after the label)
 * @param onChange {SelectChangeEventHandler | SelectNativeChangeEventHandler} Called when an option is picked with `{ selectValue, selectName, selectId, name, selectedOptions }` (Web events also carry `target`); the picked option fields are `undefined` when it is unselected on Native
 * @param onFocus {(event: ParamEventSelectFocus) => void} Called when the field gets focus
 * @param onBlur {FocusEventHandler<HTMLSelectElement> | ((event: unknown) => void)} Called when the field loses focus
 * @param accessibilityLabel {string} Accessibility label. Web: set as `aria-label` on the native `<select>` only (not with `custom` or `multiple`)
 * @param id {string} Id of the select field
 * @param testId {string} Test id. Web: `data-testid` on the field. Native: `testID` of the input
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param custom {boolean} Displays the custom dropdown list instead of the native `<select>`
 * @param name {string} Name of the select field, sent as `selectName` in the native `<select>` event
 * @param className {string} Additional CSS classes applied on the root element
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param readOnly {boolean} Prevents opening the options modal
 */
const Select = forwardRef<SelectRef, SelectProps>(({ selected, ...props }, ref): JSX.Element => {
  const [isVisibleOptions, setIsVisibleOptions] = useState<boolean>(false)
  const [selectedOptionValues, setSelectedOptionValues] = useState<SelectedValue[] | []>([])

  useEffect(() => {
    const value =
      typeof selected === 'string' || typeof selected === 'number'
        ? [selected]
        : !selected || selected === null
        ? []
        : selected

    setSelectedOptionValues(value)
  }, [selected])

  if (props.custom || props.multiple)
    return (
      <SelectContext.Provider
        value={{
          custom: props.custom || false,
          multiple: props.multiple || false,
          selectedOptionValues,
          isVisibleOptions,
          setSelectedOptionValues,
          setIsVisibleOptions,
          onChange: props.onChange,
        }}
      >
        <SelectDynamic ref={ref} selected={selected} {...props} />
      </SelectContext.Provider>
    )
  return <SelectNative ref={ref} selected={selected} {...props} />
})

Select.displayName = ComponentName.Select
export default Select
