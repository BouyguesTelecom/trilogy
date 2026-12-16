import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { StatusProps } from '@/objects/facets/Status'
import { View } from 'react-native'
import { ReactNode } from 'react'

type Styles = { [key: string]: any }

/**
 * Progress Item Interface
 */
export interface ProgressItemProps extends StatusProps, Accessibility, Dev {
  /** Content of the segment */
  children?: ReactNode
  /** Width of the segment in percent */
  percent: number
  /** Minimum value of the progress bar (`aria-valuemin`). Default: 0 */
  minPercent?: number
  /** Maximum value of the progress bar (`aria-valuemax`). Default: 100 */
  maxPercent?: number
  /** Additional CSS classes */
  className?: string
  /** Custom styles. Web: replaces the computed width style; Native: array of styles set by the parent stacked `Progress` */
  style?: Styles
}

export type ProgressItemNativeRef = View
export type ProgressItemWebRef = HTMLDivElement
