import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface TableBodyProps extends CommonProps, Dev {
  /** Rows of the body */
  children: ReactNode
  /** Text color of the body (Web only) */
  color?: TrilogyColor | TrilogyColorValues
  /** Background color of the body (Web only) */
  backgroundColor?: TrilogyColor | TrilogyColorValues
}

export type TableBodyRef = HTMLTableSectionElement
export type TableBodyNativeRef = View
