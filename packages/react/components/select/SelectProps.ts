import { TextInput } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { IconName, IconNameValues } from '@/components/icon'
import { SelectStatus, SelectStatusValues } from '@/components/select/SelectEnum'
import { BaseSyntheticEvent, FocusEvent as ReactFocusEvent, FocusEventHandler, ReactNode } from 'react'

export interface ISelectOption {
  value: string | undefined
  name: string | undefined
  id: string | undefined
}

export interface SelectChangeEventNative {
  selectValue?: string
  selectName?: string
  selectId?: string
  name?: string
  selectedOptions?: string[]
}

export interface SelectChangeEvent extends SelectChangeEventNative {
  target: EventTarget & HTMLSelectElement
}

export type SelectChangeEventHandler<T = SelectChangeEvent> = (event: T) => void
export type SelectNativeChangeEventHandler<T = SelectChangeEventNative> = (event: T) => void

export type SelectedValue = string | number | string[] | undefined
export type ParamEventSelectFocus = ReactFocusEvent | BaseSyntheticEvent
export type SelectRef = HTMLSelectElement | HTMLInputElement
export type SelectNativeRef = TextInput

interface Props {
  /** Called when the field gets focus */
  onFocus?: (event: ParamEventSelectFocus) => void
  /** Called when the field loses focus */
  onBlur?: FocusEventHandler<HTMLSelectElement> | ((event: unknown) => void)
  /** Label displayed above the field */
  label?: string
  /** SelectOption elements of the list */
  children?: ReactNode
  /** Disables the select */
  disabled?: boolean
  /** Icon displayed on the left of the field */
  iconName?: IconName | IconNameValues
  /** Selected value(s): a string, a number or an array of values */
  selected?: SelectedValue
  /** Name of the select field (Web) */
  name?: string
  /** Allows selecting several options (uses the custom dropdown on Web) */
  multiple?: boolean
  /** Placeholder text; on Web only with `custom` or `multiple` */
  placeholder?: string
  /** Displays the custom dropdown list instead of the native `<select>` (Web) */
  custom?: boolean
  /** Status style (SUCCESS|ERROR) */
  status?: SelectStatus | SelectStatusValues
  /** Marks the field as required (asterisk after the label) */
  required?: boolean
  /** Sample text displayed below the label */
  sample?: string
  /** Help text displayed below the field */
  help?: string
  /** Prevents opening the options modal (Native) */
  readOnly?: boolean
}

export interface SelectProps<T = SelectChangeEvent> extends Accessibility, Dev, CommonProps, Props {
  /** Called when an option is picked with `{ selectValue, selectName, selectId, name, selectedOptions, target }` */
  onChange?: SelectChangeEventHandler<T>
}

export interface SelectNativeProps<T = SelectChangeEventNative> extends Accessibility, Dev, CommonProps, Props {
  /** Called when an option is picked with `{ selectValue, selectName, selectId, name, selectedOptions }`; the picked option fields are `undefined` when it is unselected */
  onChange?: SelectNativeChangeEventHandler<T>
}
