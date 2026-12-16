/**
 * ListItem Interface
 */
import { ReactNode } from 'react'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { Spacing } from '@/objects/facets/Spacing'

export interface ListProps extends Accessibility, Dev, CommonProps {
  /** List items (ListItem components) */
  children?: ReactNode
  /** Displays a divider between the items */
  divider?: boolean
  /** Displays a numbered list instead of a bulleted one */
  ordered?: boolean
  /** Space between items (NONE|XXS|XS|SM|MD|LG|XL|XXL|XXXL) */
  gap?: Spacing | `${Spacing}`
}

export type ListRef = HTMLOListElement | HTMLUListElement
export type ListNativeRef = View
