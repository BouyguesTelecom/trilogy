import { View } from 'react-native'
import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Fullheight } from '@/objects/facets/Fullheight'
import { Dev } from '@/objects/facets/Dev'
import { Radius } from '@/objects/facets/Radius'
import { ReactNode } from 'react'

/**
 * Card Interface
 */

export interface CardProps extends Fullheight, Clickable, Accessibility, CommonProps, Dev {
  /** Card content */
  children?: ReactNode
  /** Flat card: adds a plain border instead of the shadow */
  flat?: boolean
  /** Lays out the children in a row */
  horizontal?: boolean
  /** Floating card: transparent background and no shadow */
  floating?: boolean
  /** Shows a loading skeleton */
  skeleton?: boolean
  /** Called on click or press: `(event?: OnClickEvent) => void` */
  onClick?: ClickEvent
  /** Reverses the order of the children */
  reversed?: boolean
  /** Link href, renders the card as an anchor */
  href?: string
  /** Marks the card as active (highlighted border) */
  active?: boolean
  /** Border radius: `xs`, `sm`, `md`, `lg`, or `full` */
  radius?: Radius | `${Radius}`
}

export type CardRef = HTMLDivElement | HTMLAnchorElement
export type CardNativeRef = View
