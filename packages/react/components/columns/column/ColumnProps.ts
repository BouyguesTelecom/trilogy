import { ColumnsSize } from '@/components/columns/ColumnsTypes'
import { Dev } from '@/objects/facets/Dev'
import { AlignableProps } from '@/objects/facets/Alignable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Columns Item Interface
 */
export interface ColumnProps extends AlignableProps, CommonProps, Dev {
  /** Column content */
  children?: ReactNode
  /** Column width in twelfths (1 to 12). Native: computed from the parent Columns width and gap */
  size?: ColumnsSize
  /** Column width from the mobile breakpoint (`is-<n>-mobile`) */
  mobileSize?: ColumnsSize
  /** Column width from the tablet breakpoint (`is-<n>-tablet`) */
  tabletSize?: ColumnsSize
  /** Column width from the touch breakpoint (applies the `is-<n>-tablet` class) */
  touchSize?: ColumnsSize
  /** Column width from the desktop breakpoint (`is-<n>-desktop`) */
  desktopSize?: ColumnsSize
  /** Column width from the widescreen breakpoint (`is-<n>-widescreen`) */
  widescreenSize?: ColumnsSize
  /** Column width from the fullhd breakpoint (`is-<n>-fullhd`) */
  fullhdSize?: ColumnsSize
  /** Column offset in twelfths (`is-offset-<n>`) */
  offset?: ColumnsSize
  /** Column offset from the mobile breakpoint (`is-offset-<n>-mobile`) */
  mobileOffset?: ColumnsSize
  /** Column offset from the tablet breakpoint (`is-offset-<n>-tablet`) */
  tabletOffset?: ColumnsSize
  /** Column offset from the touch breakpoint (applies the `is-offset-<n>-tablet` class) */
  touchOffset?: ColumnsSize
  /** Column offset from the desktop breakpoint (`is-offset-<n>-desktop`) */
  desktopOffset?: ColumnsSize
  /** Column offset from the widescreen breakpoint (`is-offset-<n>-widescreen`) */
  widescreenOffset?: ColumnsSize
  /** Column offset from the fullhd breakpoint (`is-offset-<n>-fullhd`) */
  fullhdOffset?: ColumnsSize
  /** Makes the column only as wide as its content */
  narrow?: boolean
}

export type ColumnRef = HTMLDivElement
export type ColumnNativeRef = View
