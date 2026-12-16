import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'
import { ReactNode } from 'react'

export interface PromptProps extends Accessibility, Dev, CommonProps {
  /** Prompt content (PromptFiles, PromptTextarea, PromptToolbar) */
  children?: ReactNode
  /** Disables the prompt and its sub-components. Default: false */
  disabled?: boolean
  /** Makes the prompt and its sub-components read-only. Default: false */
  readOnly?: boolean
}

export type PromptRef = HTMLFormElement
export type PromptNativeRef = View

export enum PromptStatus {
  STREAMING_ON = 'streaming-on',
  STREAMING_OFF = 'streaming-off',
}
