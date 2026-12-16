import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'
import { ChangeEvent } from 'react'

export interface PromptInputFileProps extends Accessibility, Dev, CommonProps {
  /** Called when files are selected; Web: receives the change event, Native: called without event (`e` is `undefined`) when the button is pressed */
  onChange?: (e?: ChangeEvent<HTMLInputElement>) => void
  /** Disables the button, also disabled when the prompt is disabled */
  disabled?: boolean
  /** Prevents file selection (Web: the file picker does not open; Native: `onChange` is not called), also read-only when the prompt is read-only */
  readOnly?: boolean
}
export type PromptInputFileRef = HTMLButtonElement
export type PromptInputFileNativeRef = View
