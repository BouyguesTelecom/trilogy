import { TouchableOpacity } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ChangeEvent } from 'react'

interface EventHandler {
  radioValue: string
  radioName: string
  radioChecked: boolean
  radioId: string
}

export type RadioChangeEventHandler = (event: EventHandler & Partial<ChangeEvent<HTMLInputElement>>) => void
export type RadioChangeEventHandlerNative = (event: EventHandler) => void

/**
 * radio Interface
 */
export interface RadioProps extends Accessibility, CommonProps, Dev {
  /** Whether the radio is selected */
  checked?: boolean
  /** Disables the radio */
  disabled?: boolean
  /** Prevents `onChange` from being called */
  readonly?: boolean
  /** Label displayed next to the radio */
  label?: string
  /** Called with `{ radioValue, radioName, radioChecked, radioId }` when the radio is toggled; not called when `readonly` or `disabled` */
  onChange?: RadioChangeEventHandler
  /** Name of the radio, sent as `radioName` in the event */
  name?: string
  /** Value of the radio, sent as `radioValue` in the event */
  value?: string
  /** Marks the radio as required (Web only) */
  required?: boolean
}

export interface RadioNativeProps extends Omit<RadioProps, 'onChange'> {
  /** Called with `{ radioValue, radioName, radioChecked, radioId }` when the radio is pressed; not called when `readonly` */
  onChange?: RadioChangeEventHandlerNative
}

export type RadioRef = HTMLDivElement
export type RadioNativeRef = TouchableOpacity
