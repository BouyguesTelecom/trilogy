import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useEffect, useState, ChangeEvent, forwardRef, useId } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { CheckboxProps, CheckboxRef } from '@/components/checkbox/CheckboxProps'

/**
 * Checkbox Component
 * Checkbox input with a label, for selecting one or more options.
 * @param label {string} Label of the checkbox (incompatible with children).
 * @param checked {boolean} Checked state. Default: false.
 * @param disabled {boolean} Disables the checkbox.
 * @param readonly {boolean} Prevents the user from changing the checked state.
 * @param name {string} Name of the checkbox, sent as `checkboxName` to onChange. Web also sets it as the input name. Native default: empty string.
 * @param onChange {(event: { checkboxValue: string; checkboxName: string; checkboxChecked: boolean; checkboxId: string }) => void} Called when the checked state changes. Web: `checkboxValue` is the input value and the state is not toggled internally when onChange is set. Native: `checkboxValue` is always an empty string and the state is always toggled internally.
 * @param id {string} Id of the checkbox, sent as `checkboxId` to onChange. Default: auto-generated. Web: also set on the input. Native: also the default `testID`.
 * @param testId {string} Test id: `data-testid` on the input on Web, `testID` on the checkbox box on Native (default: `id`).
 * @param accessibilityLabel {string} Has no effect: it is not forwarded to the rendered element on either platform.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Label content (incompatible with label).
 * @param value {string} Value of the checkbox input, sent as `checkboxValue` to onChange.
 * @param required {boolean} Marks the input as required.
 * @param className {string} Additional CSS classes.
 */
const Checkbox = forwardRef<CheckboxRef, CheckboxProps>(
  (
    {
      checked,
      className,
      disabled,
      readonly,
      id = useId(),
      label,
      onChange,
      name,
      value,
      children,
      required,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const [_checked, setChecked] = useState<boolean>(checked || false)

    useEffect(() => {
      if (!readonly) {
        setChecked(checked || false)
      }
    }, [checked, readonly])

    const handleOnChange = (e: ChangeEvent<HTMLInputElement>): void => {
      const { target } = e
      onChange
        ? onChange({
            checkboxId: target.id,
            checkboxValue: target.value,
            checkboxName: target.name,
            checkboxChecked: target.checked,
          })
        : setChecked(target.checked)
    }

    return (
      <div ref={ref} className={hashClass(styled, clsx('checkbox', className))}>
        <input
          data-testid={testId}
          type='checkbox'
          readOnly={readonly}
          id={id}
          required={required}
          disabled={disabled}
          name={name}
          value={value}
          checked={readonly ? checked : _checked}
          onChange={handleOnChange}
          {...others}
        />
        <label htmlFor={id} className={hashClass(styled, clsx('checkbox-label'))}>
          {label ?? children}
        </label>
      </div>
    )
  },
)

Checkbox.displayName = ComponentName.Checkbox
export default Checkbox
