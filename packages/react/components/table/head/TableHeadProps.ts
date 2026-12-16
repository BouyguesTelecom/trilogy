import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface TableHeadProps extends CommonProps, Dev {
  /** Rows of the head */
  children: ReactNode
  /** Text color of the head (Web only) */
  color?: TrilogyColor | TrilogyColorValues
  /** Background color of the head (Web only) */
  backgroundColor?: TrilogyColor | TrilogyColorValues
}

export type TableHeadRef = HTMLTableSectionElement
export type TableHeadNativeRef = View
