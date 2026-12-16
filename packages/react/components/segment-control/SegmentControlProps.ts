import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import type { View } from 'react-native'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

/**
 * SegmentedControl Interface
 */
export interface SegmentControlProps extends Clickable, CommonProps, Dev {
  /** SegmentControlItem elements (or strings); Native renders only the first 5 */
  children: ReactNode
  /** Index of the initially active segment. Default: 0 */
  activeIndex?: number
  /** Horizontal alignment of the segments (Web) */
  align?: AlignableProps['align']
}

export type SegmentControlRef = HTMLDivElement
export type SegmentControlNativeRef = View
