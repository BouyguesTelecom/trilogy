import { Dev } from '@/objects/facets/Dev'
import { AlignableProps } from '@/objects/facets/Alignable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

export interface FlexSize {
  mobile?: FlexItemSize
  tablet?: FlexItemSize
  touch?: FlexItemSize
  desktop?: FlexItemSize
  widescreen?: FlexItemSize
  fullhd?: FlexItemSize
}

/**
 * FlexItem Interface
 */
export interface FlexItemProps extends AlignableProps, CommonProps, Dev {
  /** FlexItem content */
  children?: ReactNode
  /** Item width in 12 columns (FlexItemSize 1-12) or a responsive object. Native: only a number or `mobile` is read */
  size?: FlexSize | FlexItemSize
  /** Sizes the item to its content instead of filling the available space */
  narrow?: boolean
}

export type FlexItemRef = HTMLDivElement
export type FlexItemNativeRef = View
export type FlexItemSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
