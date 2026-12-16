import { StatusProps } from '@/objects/facets/Status'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Progress Interface
 */
export interface ProgressProps extends StatusProps, CommonProps, Dev {
  /** `ProgressItem` segments, rendered when `stacked` is set */
  children?: ReactNode
  /** Current value, from 0 to `max` */
  value?: number
  /** Maximum value. Default: 100 */
  max?: number
  /** Small progress bar */
  small?: boolean
  /** Legend at the start of the bar */
  legendStart?: string
  /** Legend at the center of the bar */
  legendCenter?: string
  /** Legend at the end of the bar */
  legendEnd?: string
  /** Renders `children` as stacked segments instead of a single bar */
  stacked?: boolean
}

export type ProgressRef = HTMLDivElement
export type ProgressNativeRef = View
