import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'

export enum PromptSubmitStatus {
  STREAMING_ON = 'streaming-on',
  STREAMING_OFF = 'streaming-off',
}

export interface PromptSubmitProps extends Accessibility, Dev, CommonProps {
  /** Streaming state (STREAMING_ON|STREAMING_OFF). With STREAMING_ON a stop icon is shown and a click calls `onCancelSubmit`. Default: STREAMING_OFF */
  status?: PromptSubmitStatus
  /** Called without event (`e` is `undefined`) when the button is clicked while not streaming, not when it is disabled or read-only */
  onSubmit?: ClickEvent
  /** Called without event (`e` is `undefined`) when the button is clicked while streaming, not when it is disabled or read-only */
  onCancelSubmit?: ClickEvent
  /** Disables the button, also disabled when the prompt is disabled */
  disabled?: boolean
  /** Prevents `onSubmit` and `onCancelSubmit` from being called, also read-only when the prompt is read-only */
  readOnly?: boolean
}

export type PromptSubmitRef = HTMLAnchorElement | HTMLElement | HTMLInputElement | HTMLButtonElement
export type PromptSubmitNativeRef = View
