import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'
import { ScrollView } from 'react-native'

export interface PromptFilesProps extends Accessibility, Dev, CommonProps {
  /** `PromptFile` elements, their count is shared with the prompt */
  children?: ReactNode
}

export type PromptFilesRef = HTMLDivElement
export type PromptFilesNativeRef = ScrollView
