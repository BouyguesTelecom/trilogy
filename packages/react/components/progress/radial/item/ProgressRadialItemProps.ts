import { TrilogyColor } from '@/objects/facets/Color'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface ProgressRadialItemProps extends CommonProps {
  /** No effect: not rendered by the component */
  children?: ReactNode
  /** No effect: not read by the component */
  percent: number
  /** Color of the slice, used in its `progress-circle-background-<color>` class */
  color: 'secondary' | 'warning' | 'empty' | 'tertiary' | TrilogyColor
}
