import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'
import { ReactNode } from 'react'

export interface PromptToolsProps extends Accessibility, Dev, CommonProps {
  /** Tool components (PromptButton, PromptSelect, PromptInputFile) */
  children?: ReactNode
}

export type PromptToolsRef = HTMLDivElement
export type PromptToolsNativeRef = View
