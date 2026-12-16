import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { RefObject, forwardRef, useContext } from 'react'
import { SelectContext } from '@/components/select/context'
import { SelectedValue } from '@/components/select/SelectProps'
import { SelectOptionProps, SelectOptionRef } from '@/components/select/option/SelectOptionProps'

/**
 * SelectOption Component
 * Option of a Select, identified by its value.
 * @param children {string} Option text, takes precedence over `label`
 * @param label {string} Option text when `children` is not set; on Web also `aria-label` of the native `<option>`
 * @param value {string | number} Value of the option, read by the parent Select. Default on Web: empty string
 * @param disabled {boolean} Disables the option
 * @param iconName {IconName | IconNameValues} Icon displayed in the option; on Web only with the custom or multiple dropdown
 * @param onClick {ClickEvent} Called when the option is clicked; on Web only called by the native `<option>`, not by the custom or multiple dropdown
 * @param id {string} Id of the option, sent as `selectId` in the Select event
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes, applied only with the custom or multiple dropdown
 * @param testId {string} Test id set as `data-testid` on the option
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the option
 */
const SelectOption = forwardRef<SelectOptionRef, SelectOptionProps>(
  ({ id, className, value = '', disabled, children, onClick, label, iconName, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const { custom, selectedOptionValues, setSelectedOptionValues, multiple, setIsVisibleOptions, onChange } =
      useContext(SelectContext)

    const isChecked = selectedOptionValues.includes(value)

    const selectClasses = hashClass(styled, clsx('option', isChecked && 'focus', disabled && is('disabled'), className))

    const handleClickOption = () => {
      setSelectedOptionValues((prev: SelectedValue[]) => {
        const isInclude = prev.includes(value)

        const newOptionsSelected =
          !multiple && isInclude
            ? []
            : !multiple && !isInclude
            ? [value]
            : isInclude
            ? prev.filter((opt) => opt !== value)
            : [...prev, value]

        if (onChange) {
          onChange({
            selectValue: isInclude ? undefined : value,
            selectName: isInclude ? undefined : children || label,
            selectId: isInclude ? undefined : id,
            name: isInclude ? undefined : children || label,
            selectedOptions: newOptionsSelected as string[],
            target: undefined as unknown as EventTarget & HTMLSelectElement,
          })
        }

        return newOptionsSelected
      })

      if (!multiple) setIsVisibleOptions(false)
    }

    if (custom || multiple) {
      return (
        <li
          ref={ref as RefObject<HTMLLIElement>}
          id={id}
          className={selectClasses}
          data-selected={isChecked}
          role='option'
          aria-selected={isChecked}
          data-value={value}
          onClick={!disabled ? handleClickOption : undefined}
          data-testid={testId}
          {...others}
        >
          {iconName && <Icon name={iconName} />}
          {label || children}
        </li>
      )
    }

    return (
      <option
        ref={ref as RefObject<HTMLOptionElement>}
        role='option'
        id={id}
        value={value}
        disabled={disabled}
        aria-label={label}
        data-testid={testId}
        onClick={onClick}
        {...others}
      >
        {children || label}
      </option>
    )
  },
)

SelectOption.displayName = ComponentName.SelectOption
export default SelectOption
