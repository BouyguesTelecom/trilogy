import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

/**
 * Rows Interface
 */
export interface RowProps extends CommonProps, Dev {
  /** Row content */
  children?: ReactNode
  /** Keeps the row at its content size instead of growing */
  narrow?: boolean
}

export type RowRef = HTMLDivElement
export type RowNativeRef = View

