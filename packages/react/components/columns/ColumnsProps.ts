import { GapSize } from '@/components/columns/ColumnsTypes'
import { Dev } from '@/objects/facets/Dev'
import { AlignableProps } from '@/objects/facets/Alignable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Columns Interface
 */
export interface ColumnsProps extends AlignableProps, CommonProps, Dev {
  /** Column components */
  children?: ReactNode
  /** Lets columns wrap onto several lines */
  multiline?: boolean
  /** Makes the columns scrollable horizontally */
  scrollable?: boolean
  /** Gap between columns (0 to 10). Web: `has-gap-<n>` class; Native: 0, 4, 8, 12, 16, 24, 32, 40, 48, 54 or 62 px, default 16 px */
  gap?: GapSize
  /** Extends the columns to the full width of the screen */
  fullBleed?: boolean
  /** Keeps the columns side by side on mobile instead of stacking them */
  mobile?: boolean
  /** Removes the margin of the columns */
  marginless?: boolean
  /** Makes the columns take the full height of the parent */
  fullheight?: boolean
}

export type ColumnsRef = HTMLDivElement
export type ColumnsNativeRef = View
