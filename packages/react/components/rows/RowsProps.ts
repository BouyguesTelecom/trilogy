import { CommonProps } from '@/objects/facets/CommonProps'
import { GapSize } from '@/components/columns/ColumnsTypes'
import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Rows Interface
 */
export interface RowsProps extends CommonProps, Dev {
  /** Rows content */
  children?: ReactNode
  /** Gap size between rows (0 to 10). Native default: 16px; Web default: the stylesheet gap */
  gap?: GapSize
}

export type RowsRef = HTMLDivElement
export type RowsNativeRef = View

