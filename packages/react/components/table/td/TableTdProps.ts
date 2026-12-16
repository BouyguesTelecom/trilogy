import { View } from 'react-native'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface TableTdProps extends Clickable, CommonProps, Dev {
  /** Cell content */
  children: ReactNode
  /** Number of rows the cell spans (Web only) */
  rowSpan?: number
  /** Number of columns the cell spans (Web only) */
  colSpan?: number
}

export type TableTdRef = HTMLTableCellElement
export type TableTdNativeRef = View
