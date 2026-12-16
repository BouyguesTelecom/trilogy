
import { NativeSyntheticEvent, type TextInput, TextInputSubmitEditingEventData } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'

import { type ChangeEvent, FocusEventHandler, ReactNode, BaseSyntheticEvent, FormEvent, MouseEvent as ReactMouseEvent } from 'react'
import { CommonProps } from '@/objects/facets/CommonProps'
import { IconName, IconNameValues } from '@/components/icon'
import {
  InputAutoCapitalize,
  InputAutoCapitalizeValues,
  InputAutoCompleteType,
  InputAutoCompleteTypeValues,
  InputKeyboardAppearance,
  InputKeyboardAppearanceValues,
  InputKeyboardType,
  InputKeyboardTypeValues,
  InputStatus,
  InputStatusValues,
  InputTextContentType,
  InputTextContentTypeValues,
  InputType,
  InputTypeValues,
} from '@/components/input/InputEnum'

export interface InputChangeEventWeb {
  inputName: string
  inputValue: string
  inputSelectionStart: number | null
  target: EventTarget
  event: ChangeEvent<HTMLInputElement> | InputChangeEventWeb
}

export interface InputChangeEventNative {
  inputName: string
  inputValue: string
  inputSelectionStart: number | null
}

export type InputChangeEventHandlerWeb = (event: InputChangeEventWeb) => void
export type InputChangeEventHandlerNative = (event: InputChangeEventNative) => void

export interface InputKeyboardEvent {
  inputName: string
  inputValue: string
  inputKeyCode: number
  target?: ChangeEvent<HTMLInputElement> | NativeSyntheticEvent<any> | EventTarget
  preventDefault: () => void
}

export type InputKeyboardEventHandler = (event: InputKeyboardEvent) => void

export interface InputClickEvent {
  inputName: string
  inputValue: string
  target?: ChangeEvent<HTMLInputElement> | NativeSyntheticEvent<any> | EventTarget
}

export type InputClickEventHandler = (event: InputClickEvent) => void

export interface InputNativeEvents {
  /** Not called: the Native input does not read it */
  onClick?: InputClickEventHandler
  /** Called when an icon is pressed, also on the password toggle and the search clear button */
  onIconClick?: InputClickEventHandler
  /** Called on every change with `{ inputName, inputValue, inputSelectionStart }` (`inputSelectionStart` is always `null`) */
  onChange?: InputChangeEventHandlerNative
  /** Called on focus */
  onFocus?: (event: BaseSyntheticEvent) => void
  /** Called on blur */
  onBlur?: (event: unknown) => void
}

export interface InputWebEvents {
  /** Called on every change with `{ inputName, inputValue, inputSelectionStart, target, event }` */
  onChange?: InputChangeEventHandlerWeb
  /** Called on key up with `{ inputName, inputValue, inputKeyCode, target, preventDefault }` */
  onKeyUp?: InputKeyboardEventHandler
  /** Called on key press with `{ inputName, inputValue, inputKeyCode, target, preventDefault }` */
  onKeyPress?: InputKeyboardEventHandler
  /** Called when an icon is clicked, `inputName` is the icon name */
  onIconClick?: InputClickEventHandler
  /** Called on click with `{ inputName, inputValue, target }` */
  onClick?: InputClickEventHandler
  /** Called on focus */
  onFocus?: FocusEventHandler<HTMLInputElement>
  /** Called on blur */
  onBlur?: FocusEventHandler<HTMLInputElement>
}

export type KeyType = 'done' | 'go' | 'next' | 'search' | 'send' | 'none' | 'default'

/**
 * Input Interface
 */
export interface InputProps extends Accessibility, Dev, CommonProps {
  /** Input type (TEXT|NUMBER|PASSWORD|SEARCH|DATE|DATETIME_LOCAL|EMAIL, plus any HTML input type on Web) */
  type?: InputType | InputTypeValues
  /** Label displayed above the input */
  label?: string
  /** Sample text displayed below the label */
  sample?: string
  /** Placeholder text */
  placeholder?: string
  /** Initial value */
  defaultValue?: string
  /** Controlled value */
  value?: string
  /** Disables the input */
  disabled?: boolean
  /** Displays a loader and hides the right icons (Web only) */
  loading?: boolean
  /** Icon displayed on the left of the input */
  iconNameLeft?: IconName | IconNameValues
  /** Icon displayed on the right of the input */
  iconNameRight?: IconName | IconNameValues
  /** Status style (SUCCESS|WARNING|ERROR|DEFAULT, DANGER is deprecated) */
  status?: InputStatus | InputStatusValues
  /** Called when the status changes, and once on mount with the initial status (Web only) */
  onStatusChange?: (status: InputStatus | InputStatusValues) => void
  /** Function returning the status once the input was focused then blurred, takes precedence over `patternValidator` (Web only) */
  customValidator?: (value: string) => InputStatus | InputStatusValues
  /** Regex used to set the status (SUCCESS or ERROR) once the input was focused then blurred (Web only) */
  patternValidator?: RegExp
  /** Help text displayed below the input (a string is rendered as styled text, a node as is) */
  help?: string | ReactNode
  /** Input name, sent back in event payloads (`inputName`) */
  name?: string
  /** Focus state used to trigger the validators, it does not move the DOM focus (Web only) */
  focused?: boolean
  /** Keyboard appearance (DEFAULT|LIGHT|DARK) (Native only) */
  keyboardStyle?: InputKeyboardAppearance | InputKeyboardAppearanceValues
  /** Auto capitalization (NONE|SENTENCES|WORDS|CHARACTERS) */
  autoCapitalize?: InputAutoCapitalize | InputAutoCapitalizeValues
  /** Enables auto correction (Native only) */
  autoCorrect?: any
  /** Autofill hint passed as `autoComplete` */
  autoCompleteType?: InputAutoCompleteType | InputAutoCompleteTypeValues
  /** Content type hint for the system keyboard and autofill (Native only) */
  textContentType?: InputTextContentType | InputTextContentTypeValues
  /** Keyboard type (Native only) */
  keyboardType?: InputKeyboardType | InputKeyboardTypeValues
  /** Does not update the internal value on change, so the value only follows `value` (Web only) */
  forceControl?: boolean
  /** Called when the mouse enters the input (Web only) */
  onMouseEnter?: (event: ReactMouseEvent) => void
  /** Called when the mouse leaves the input (Web only) */
  onMouseLeave?: (event: ReactMouseEvent) => void
  /** Return key type (done|go|next|search|send|none|default) (Native only) */
  keyType?: KeyType
  /** Called when the return key is pressed (Native only) */
  onSubmit?: (event: NativeSyntheticEvent<TextInputSubmitEditingEventData> | FormEvent<HTMLInputElement>) => void
  /** Minimum number of characters (Web only) */
  minLength?: number
  /** Maximum number of characters */
  maxLength?: number
  /** Displays a security gauge below a PASSWORD input */
  securityGauge?: boolean
  /** Deprecated predefined rules checked by the security gauge, use `securityRules` instead */
  validationRules?: IValidationRules
  /** Rules checked by the security gauge (label, regex, optional data attributes) */
  securityRules?: ISecurityRules[]
  /** Marks the input as required */
  required?: boolean
  /** Makes the input read only */
  readOnly?: boolean
  /** Minimum value (Web only) */
  min?: string | number
  /** Maximum value (Web only) */
  max?: string | number
  /** Step of the value (Web only) */
  step?: string | number
  /** Formats the value on every change and the initial value */
  formatPattern?: (value: string) => string
}

export interface ILengthVerify {
  min?: number
  max?: number
}

export interface IValidationRules {
  length?: ILengthVerify
  number?: boolean
  uppercase?: boolean
  lowercase?: boolean
  specialChars?: boolean
}

export interface ISecurityRules {
  label?: string
  patternValidator?: RegExp
  dataAttribute?: { [key: string]: string | boolean | number }
}

export type InputRef = HTMLInputElement
export type InputNativeRef = TextInput
