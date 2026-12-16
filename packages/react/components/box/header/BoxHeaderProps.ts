/**
 * Box Header Interface
 */
import { Accessibility } from '@/objects/facets/Accessibility'
import { AlignableProps } from '@/objects/facets/Alignable'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

export interface BoxHeaderProps extends AlignableProps, Accessibility, CommonProps, Dev {
  /** Header content */
  children?: ReactNode
  /** Background color of the header */
  variant?: TrilogyColor | TrilogyColorValues
}

export type BoxHeaderRef = HTMLDivElement
export type BoxHeaderNativeRef = View
