/**
 * ChipsList Interface
 */
import { ScrollView, type View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactElement, ReactNode } from 'react'

export interface ChipsListProps extends CommonProps, Dev {
  /** Chips of the list */
  children?: ReactNode | ReactElement
  /** Multiple selection mode: Native shows a check icon on active chips, Web adds the `is-multiple` class */
  multiple?: boolean
  /** Makes the list scrollable horizontally; defaults to `true` on Native, not scrollable on Web */
  scrollable?: boolean
  /** Id of the element that labels the list (`aria-labelledby` on Web, `accessibilityLabelledBy` on Android) */
  accessibilityLabelledBy?: string
}

export type ChipsListRef = HTMLDivElement
export type ChipsListNativeRef = View | ScrollView
