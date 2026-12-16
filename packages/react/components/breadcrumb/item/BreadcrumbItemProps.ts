import { TouchableOpacity } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ElementType } from 'react'

export interface BreadcrumbItemProps extends Accessibility, Clickable, Dev {
  /** Item text */
  children?: string
  /** Marks the current page (Web: `aria-current="page"` and plain text instead of a link, except with `routerLink`; Native: no underline) */
  active?: boolean
  /** Url (Web: passed to `routerLink`, only used together with it; Native: opened with `Linking.openURL` on press) */
  to?: string
}

/**
 * Breadcrumb Item Interface
 */
export interface BreadcrumbItemPropsWeb extends Accessibility, Clickable, BreadcrumbItemProps, Dev, CommonProps {
  /** Url rendered as a native `<a>` link, used when `routerLink` and `to` are not both set */
  href?: string
  /** Custom router link component, used together with `to` */
  routerLink?: ElementType
}

export type BreadcrumbItemRef = HTMLLIElement
export type BreadcrumbItemNativeRef = TouchableOpacity
