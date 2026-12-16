import { ComponentName } from '@/components/enumsComponentsName'
import Input from '@/components/input/Input.native'
import { Modal, ModalBody } from '@/components/modal'
import { useCallback, useEffect, useState, Children, forwardRef, isValidElement, useId, useMemo } from 'react'
import { Pressable, View } from 'react-native'
import { SelectNativeProps, SelectNativeRef, SelectedValue } from '@/components/select/SelectProps'
import SelectOption from '@/components/select/option'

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
const Select = forwardRef<SelectNativeRef, SelectNativeProps>(
  (
    { children, id, selected, iconName, onChange, disabled, multiple, onBlur, status, readOnly, ...others },
    ref,
  ): JSX.Element => {
    const [selectedValues, setSelectedValues] = useState<SelectedValue>(selected)
    const [selectedNames, setSelectedNames] = useState<string[]>([])
    const [display, setDisplay] = useState<boolean>(false)
    const reactId = useId()

    useEffect(() => {
      const labelSelected = Children.map(children, (child) => {
        if (!isValidElement(child)) return false
        const label = child.props.children || child.props.label
        switch (true) {
          case (Array.isArray(selected) && (selected as (number | string)[]).includes(child.props.value)) ||
            (!Array.isArray(selected) && child.props.value === selected):
            return label
          default:
            return false
        }
      })?.filter((item) => item)
      labelSelected && setSelectedNames(labelSelected)
      setSelectedValues(selected)
    }, [selected])

    const handleOpenCloseModal = useCallback(() => {
      !disabled && !readOnly && setDisplay((prev) => !prev)
    }, [disabled, readOnly])

    const isChecked = useCallback(
      (value: string) =>
        (multiple && selectedValues && typeof selectedValues !== 'string' && typeof selectedValues !== 'number'
          ? selectedValues?.includes(value)
          : selectedValues === value),
      [multiple, selectedValues],
    )

    const setNewSelectedValues = useCallback(
      ({
        isChecked,
        children,
        label,
        value,
      }: {
        isChecked: boolean
        children: string
        label: string
        value: string
      }) => {
        const selectedOptions: string[] = []
        if (isChecked) {
          setSelectedValues((prev) => {
            switch (true) {
              case Array.isArray(prev):
                setSelectedNames((prev) => prev.filter((txt) => ![children, label].includes(txt)))
                const opts = (prev as string[]).filter((item: string | number) => item !== value)
                selectedOptions.push(...opts)
                return opts
              case !Array.isArray(prev):
                setDisplay(false)
                setSelectedNames([])
                return undefined
              default:
                return value
            }
          })
        }
        if (!isChecked) {
          setSelectedValues((prev) => {
            if (Array.isArray(prev)) {
              const opts = [...prev, value]
              selectedOptions.push(...opts)
              return opts
            }
            selectedOptions.push(value)
            return value
          })
          setSelectedNames((prev) => {
            if (multiple) return [...prev, children || label]
            setDisplay(false)
            return [children || label]
          })
        }
        return selectedOptions
      },
      [multiple],
    )

    const options = useMemo(() => {
      return Children.map(children, (child, index) => {
        if (!isValidElement(child)) return null
        const clickEventValue = (v: string) => {
          switch (true) {
            case (multiple && (selectedValues as (number | string)[])?.includes(child.props.value)) ||
              (!multiple && selectedValues === child.props.value):
              return undefined
            default:
              return v
          }
        }
        const props = {
          ...child.props,
          checked: isChecked(child.props.value),
          onClick: () => {
            if (child.props.disabled) return
            const opts = setNewSelectedValues({
              children: child.props.children,
              label: child.props.label,
              value: child.props.value,
              isChecked: isChecked(child.props.value),
            })
            onChange &&
              onChange({
                selectValue: clickEventValue(child.props.value),
                selectName: clickEventValue(child.props.children || child.props.label),
                selectId: clickEventValue(child.props.id),
                name: clickEventValue(child.props.children || child.props.label),
                selectedOptions: opts,
              })
            if (child.props.onClick) child.props.onClick()
          },
        }
        return <SelectOption {...props} key={`${reactId}_${index}`} />
      })
    }, [multiple, selectedValues, children])

    return (
      <Modal
        active={display}
        onClose={handleOpenCloseModal}
        trigger={
          <Pressable onPress={handleOpenCloseModal}>
            <Input
              status={status}
              ref={ref}
              onBlur={onBlur as (event: unknown) => void}
              onIconClick={handleOpenCloseModal}
              disabled={disabled}
              iconNameLeft={iconName}
              iconNameRight={display ? 'tri-arrow-up' : 'tri-arrow-down'}
              value={selectedNames.join(', ')}
              defaultValue={selectedNames.join(', ')}
              {...{ editable: false, pointerEvents: 'none', id }}
              {...others}
            />
          </Pressable>
        }
      >
        <ModalBody>
          <View style={{ paddingBottom: 20 }}>{options}</View>
        </ModalBody>
      </Modal>
    )
  },
)

Select.displayName = ComponentName.Select
export default Select
