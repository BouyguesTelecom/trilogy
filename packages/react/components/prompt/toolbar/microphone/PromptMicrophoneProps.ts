import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'

export interface PromptMicrophoneProps extends Accessibility, Dev, CommonProps, Clickable {
  /** Disables the button, also disabled when the prompt is disabled. Default: false */
  disabled?: boolean
  /** Prevents `onClick` from being called, also read-only when the prompt is read-only */
  readOnly?: boolean
  /** Marks the microphone as recording */
  isListening?: boolean
}

export type PromptMicrophoneRef = HTMLAnchorElement | HTMLElement | HTMLInputElement | HTMLButtonElement
export type PromptMicrophoneNativeRef = View
