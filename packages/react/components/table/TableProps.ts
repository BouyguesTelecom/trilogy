import { Fullwidth } from '@/objects/facets/Fullwidth'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

export enum TableBorderEnum {
  ALL = 'all',
  INNER = 'inner',
  LINES = 'lines',
}

export interface TableProps extends Fullwidth, CommonProps, Dev {
  /** Table content (`TableHead`, `TableBody`) */
  children: ReactNode
  /** Border style (ALL|INNER|LINES) */
  border?: TableBorderEnum
  /** Alternates the background of the rows (Web only) */
  striped?: boolean
  /** Reduces the cell spacing (Web only) */
  compact?: boolean
}

export type TableRef = HTMLTableElement
export type TableNativeRef = View
