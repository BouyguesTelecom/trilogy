import { Dev } from '@/objects/facets/Dev'
import { Marginless } from '@/objects/facets/Marginless'
import { IconName, IconNameValues } from '@/components/icon'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'

/**
 * Divider Interface
 */

export interface DividerProps extends Marginless, CommonProps, Dev {
  /** Text displayed in the middle of the divider; takes precedence over `iconName` */
  content?: string
  /** Full-width separator inside another component */
  unboxed?: boolean
  /** Icon displayed in the middle of the divider when there is no `content` */
  iconName?: IconNameValues | IconName
  /** Inverted divider color */
  inverted?: boolean
}

export type DividerRef = HTMLDivElement
export type DividerNativeRef = View
