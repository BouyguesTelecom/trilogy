import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Timeline Interface
 */
export interface TimelineProps extends CommonProps, Dev {
  /** Timeline items */
  children: ReactNode
  /** Lays the timeline out horizontally */
  horizontal?: boolean
}

export type TimelineRef = HTMLDivElement
export type TimelineNativeRef = View
