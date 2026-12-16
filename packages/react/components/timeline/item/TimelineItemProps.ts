import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Timeline Item Interface
 */
export interface TimelineItemProps extends Dev {
  /** Item content */
  children: ReactNode
  /** Marks the item as done */
  done?: boolean
  /** Marks the item as active */
  active?: boolean
  /** Marks the item as cancelled */
  cancel?: boolean
}

/**
 * Timeline Item Web Interface
 */
export interface TimelineItemWebProps extends TimelineItemProps, CommonProps {
  /** Marks the item as done */
  done?: boolean
  /** Marks the item as active */
  active?: boolean
  /** Marks the item as cancelled */
  cancel?: boolean
}

export type TimelineItemRef = HTMLDivElement
export type TimelineItemNativeRef = View
