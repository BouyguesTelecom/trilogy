import { IconName, IconNameValues } from '@/components/icon/IconNameEnum'
import { Referenceable, ReferenceableNative } from '@/objects/facets/Referenceable'

import { TextInput } from 'react-native'
import { IconStatus } from '@/components/icon'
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
} from '@/components/input/InputEnum'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'

export interface TextareaChangeEvent {
  /** Name of the textarea */
  textareaName: string
  /** Current text of the textarea */
  textareaValue: string
}

export type TextareaChangeEventHandler = (event: TextareaChangeEvent) => void

type TextareaPropsWeb = Accessibility &
  Dev & {
    /** Placeholder shown when the textarea is empty */
    placeholder?: string
    /** Initial value, re-applied when it changes */
    defaultValue?: string
    /** Controlled value */
    value?: string
    /** Disables the textarea */
    disabled?: boolean
    /** Called with `{ textareaName, textareaValue }` when the text changes */
    onChange?: TextareaChangeEventHandler
    /** Status: `SUCCESS`, `WARNING`, `DANGER`, `ERROR` or `DEFAULT` */
    status?: InputStatus | InputStatusValues | IconStatus
    /** Help text displayed below the textarea */
    help?: string
    /** @deprecated Name of the textarea, returned as `textareaName` */
    name?: string
    /** Keyboard appearance (Native only) */
    keyboardStyle?: InputKeyboardAppearance | InputKeyboardAppearanceValues
    /** Auto-capitalization: `none`, `sentences`, `words` or `characters` */
    autoCapitalize?: InputAutoCapitalize | InputAutoCapitalizeValues
    /** Auto-correction of the typed text */
    autoCorrect?: any
    /** Has no effect: it is not read by the component */
    autoCompleteType?: InputAutoCompleteType | InputAutoCompleteTypeValues
    /** Content type hint given to the keyboard and the system (Native only) */
    textContentType?: InputTextContentType | InputTextContentTypeValues
    /** Keyboard type (Native only) */
    keyboardType?: InputKeyboardType | InputKeyboardTypeValues
    /** Minimum number of characters (Web only) */
    minLength?: number
    /** Maximum number of characters, also displays a counter */
    maxLength?: number
    /** Number of visible text lines (Web only) */
    rows?: number
    /** Label displayed above the textarea */
    label?: string
    /** Icon displayed on the left of the textarea */
    iconNameLeft?: IconName | IconNameValues
    /** Icon displayed on the right of the textarea */
    iconNameRight?: IconName | IconNameValues
    /** Height of the textarea (Native only) */
    customHeight?: number
    /** Displays an asterisk after the label; on Web also sets the `required` attribute */
    required?: boolean
    /** Sample text displayed below the label */
    sample?: string
  }

export type TextareaNativeProps = TextareaPropsWeb & ReferenceableNative<TextInput>

/**
 * Textarea Interface
 */
export type TextareaProps = TextareaPropsWeb & Referenceable<HTMLTextAreaElement> & CommonProps

export type TextareaRef = HTMLTextAreaElement
export type TextareaNativeRef = TextInput
