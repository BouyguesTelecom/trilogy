import { AriaRole, ElementType, ReactNode } from 'react'
import { Role, type Text } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'

/**
 * Link Interface
 */

interface Link extends Accessibility, Clickable, Dev, CommonProps {
  /** Link content */
  children?: ReactNode
  /** Destination: route given to `routerLink` on Web, URL opened on press on Native */
  to?: string
  /** Link URL (Web only) */
  href?: string
  /** Custom router link component, rendered when `to` is also set (Web only) */
  routerLink?: ElementType
  /** Icon displayed after the content */
  iconName?: IconName | IconNameValues
  /** Declared but not read by Link: no effect */
  inline?: boolean
  /** Inverted link color */
  inverted?: boolean
  /** Opens the link in a new tab (Web only) */
  blank?: boolean
  /** Title attribute (Web only) */
  title?: string
  /** Rel attribute (Web only) */
  rel?: string
  /** Small link (Web only) */
  small?: boolean
}

export interface LinkProps extends Link {
  /** Accessibility role */
  role?: AriaRole
}

export interface LinkPropsNative extends Link {
  /** Accessibility role */
  role?: Role
}

export type LinkRef = HTMLElement | HTMLAnchorElement
export type LinkNativeRef = Text
