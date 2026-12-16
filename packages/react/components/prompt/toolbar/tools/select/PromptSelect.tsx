import { ComponentName } from '@/components/enumsComponentsName'
import { PromptContext } from '@/components/prompt/context'
import { Select } from '@/components/select'
import { SelectProps } from '@/components/select/SelectProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import clsx from 'clsx'
import { useContext, useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react'
import { PromptSelectRef } from '@/components/prompt/toolbar/tools/select/PromptSelectProps'

const PADDING_SELECT_OPTION = 58

/**
 * PromptSelect Component
 * Select of a prompt toolbar. Web: the field width follows the text of the selected option.
 * @param children {ReactNode} PromptSelectOption elements of the list
 * @param label {string} Label displayed above the field
 * @param sample {string} Sample text displayed below the label
 * @param help {string} Help text displayed below the field
 * @param placeholder {string} Placeholder text. Web: only with `custom` or `multiple`
 * @param iconName {IconName | IconNameValues} Icon displayed on the left of the field
 * @param status {SelectStatus | SelectStatusValues} Status style (SUCCESS|ERROR)
 * @param selected {SelectedValue} Selected value(s): a string, a number or an array of values
 * @param disabled {boolean} Disables the select, also disabled when the prompt is disabled
 * @param readOnly {boolean} Prevents opening the options (Web: native `<select>` only; Native: options modal), also read-only when the prompt is read-only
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
 */
const PromptSelect = forwardRef<PromptSelectRef, SelectProps>(
  ({ className, disabled, readOnly, ...others }, ref) => {
    const { styled } = useTrilogyContext()
    const { isDisabled, isReadonly } = useContext(PromptContext)

    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly
    const classes = clsx('prompt-toolbar-tool', className)

    const refSpan = useRef<HTMLSpanElement>(null)
    const refSelect = useRef<HTMLSelectElement>(null)

    const [span, setSpan] = useState<string>('')
    const [width, setWidth] = useState<number>()

    useImperativeHandle(ref, () => refSelect.current as HTMLSelectElement)

    useEffect(() => {
      if (refSpan.current && refSpan.current.clientWidth !== 0) {
        setWidth(refSpan.current.clientWidth + PADDING_SELECT_OPTION)
      }
    }, [refSpan, span])

    useEffect(() => {
      if (refSelect.current) {
        const { options } = refSelect.current
        const selectedOptions = [...options].find((elm) => elm.value === others.selected)
        if (selectedOptions?.text) setSpan(selectedOptions?.text)
      }
    }, [others.selected])

    return (
      <>
        <Select
          disabled={isDisable}
          ref={refSelect}
          className={classes}
          {...{
            ...others,
            style: {
              width: width ?? undefined,
            },
            onMouseDown: (e: MouseEvent) => {
              if (isDisable || isReadOnly) return e.preventDefault()
            },
          }}
          onChange={(e) => {
            if (others.onChange) others.onChange(e)
            if (e.target.selectedOptions) {
              setSpan(e.target.selectedOptions[0].text)
            }
          }}
        />
        <span ref={refSpan} style={{ position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap' }}>
          {span}
        </span>
      </>
    )
  },
)

PromptSelect.displayName = ComponentName.PromptSelect
export default PromptSelect
