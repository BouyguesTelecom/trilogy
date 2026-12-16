import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { Referenceable, ReferenceableNative } from '@/objects/facets/Referenceable'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { TouchableOpacity, View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

interface TableTrPropsWeb extends Clickable, Dev {
  /** Cells of the row */
  children: ReactNode
  /** Marks the row as expandable; on Native, pressing it toggles the `expanded` content */
  expandable?: boolean
  /** Web: adds the expanded class when truthy; Native: content shown under the row once toggled */
  expanded?: boolean | ReactNode | string
  /** Additional CSS classes on the `tr` (Web only) */
  className?: string
  /** Marks the row as an expansion row (Web only) */
  expansion?: boolean
  /** Highlight color class of the row (Web only) */
  color?: TrilogyColor | TrilogyColorValues
}

export type TableTrPropsNative = TableTrPropsWeb & ReferenceableNative<TouchableOpacity>

export type TableTrProps = TableTrPropsWeb & Referenceable<HTMLTableRowElement> & CommonProps

export type TableTrRef = HTMLTableRowElement
export type TableTrNativeRef = View
