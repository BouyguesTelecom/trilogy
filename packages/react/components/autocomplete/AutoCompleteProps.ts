import { FocusEventHandler, BaseSyntheticEvent, ReactNode } from 'react'
import { View } from 'react-native'
import {
  InputChangeEventNative,
  InputChangeEventWeb,
  InputClickEvent,
  InputProps,
} from '@/components/input/InputProps'
import { CommonProps } from '@/objects/facets/CommonProps'

/**
 * AutoComplete Interface
 */
export interface AutoCompletePropsWeb<T = string> extends InputProps, CommonProps {
  /** Custom renderer of a suggestion item. Default: the item label */
  children?: (item: T) => ReactNode
  /** No effect: the input is always controlled by `value` */
  defaultValue?: string
  /** Controlled value of the input */
  value?: string
  /** Items to suggest (strings or `{ label, data }` items) */
  data: T[]
  /** Additional CSS classes of the menu */
  classNameMenu?: string
  /** Absolute position of the menu */
  absoluteMenu?: boolean
  /** Full width of the menu */
  fullwidthMenu?: boolean
  /** Custom matching function. Default: case-insensitive match of every word of the input */
  matching?: (data: T[], value: string) => T[]
  /** Called when the input value changes, with the input name, value, and underlying event */
  onChange?: (event: InputChangeEventWeb) => void
  /** Called with the selected item and its index in `data`, or in the suggestions when `data` is empty */
  onItemSelected?: (event: ItemSelectedEvent<T | null>) => void
  /** Initial visibility of the suggestions menu. Default: false */
  displayMenu?: boolean
  /** Called when an input icon is clicked */
  onIconClick?: (event: InputClickEvent) => void
  /** Async suggestions provider, replaces `matching` when set */
  getSuggestions?: (search: string) => Promise<T[]>
  /** Debounce delay in ms before suggestions are computed */
  debounceSuggestionsTimeout?: number
  /** Called when the input gets focus, the menu is then displayed */
  onFocus?: FocusEventHandler<HTMLInputElement>
  /** Called when the input loses focus, the menu is hidden 250 ms later */
  onBlur?: FocusEventHandler<HTMLInputElement>
}

export interface AutoCompletePropsNative<T = string> extends InputProps {
  /** Custom renderer of a suggestion item. Default: the item label */
  children?: (item: T) => ReactNode
  /** No effect: the input is always controlled by `value` */
  defaultValue?: string
  /** Controlled value of the input */
  value?: string
  /** Items to suggest (strings or `{ label, data }` items) */
  data: T[]
  /** Additional CSS classes of the menu */
  classNameMenu?: string
  /** Absolute position of the menu */
  absoluteMenu?: boolean
  /** Full width of the menu */
  fullwidthMenu?: boolean
  /** Custom matching function. Default: case-insensitive match of every word of the input */
  matching?: (data: T[], value: string) => T[]
  /** Called when the input value changes, with the input name, value, and selection start */
  onChange?: (event: InputChangeEventNative) => void
  /** Called with the selected item and its index in `data`, or in the suggestions when `data` is empty */
  onItemSelected?: (event: ItemSelectedEvent<T | null>) => void
  /** Initial visibility of the suggestions menu. Default: false */
  displayMenu?: boolean
  /** No effect: it is not forwarded to the input icon */
  onIconClick?: (event: InputClickEvent) => void
  /** Async suggestions provider, replaces `matching` when set */
  getSuggestions?: (search: string) => Promise<T[]>
  /** Debounce delay in ms before suggestions are computed */
  debounceSuggestionsTimeout?: number
  /** Called when the input gets focus, the menu is then displayed */
  onFocus?: (event: BaseSyntheticEvent) => void
  /** Called when the input loses focus */
  onBlur?: (event: unknown) => void
}

export interface Item<T = string> {
  label: string
  data: T
}

export interface ItemSelectedEvent<T> {
  value: T
  index: number
}

export type AutocompleteRef = HTMLInputElement
export type AutocompleteNativeRef = View
