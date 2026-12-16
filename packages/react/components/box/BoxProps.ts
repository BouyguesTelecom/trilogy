import { TouchableOpacity, type View } from 'react-native'
import { Padding } from '@/objects/facets/Padding'
import { BackgroundProps } from '@/objects/atoms/Background'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Clickable } from '@/objects/facets/Clickable'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { Fullheight } from '@/objects/facets/Fullheight'
import { Radius } from '@/objects/facets/Radius'
import { ReactNode } from 'react'

/**
 * Box Interface
 */
export interface BoxProps extends BackgroundProps, Clickable, Fullheight, Accessibility, Dev, CommonProps {
  /** Box content */
  children?: ReactNode
  /** Shows a loading skeleton */
  skeleton?: boolean
  /** Link href, renders the box as an anchor */
  href?: string
  /** Adds a left highlight border with the given color */
  highlighted?: TrilogyColor | TrilogyColorValues
  /** Removes the box shadow */
  shadowless?: boolean
  /** Source of the background image */
  backgroundSrc?: string
  /** Offsets the box so its header overlaps above it */
  headerOffset?: boolean
  /** Flat box: removes the shadow and adds a plain border */
  flat?: boolean
  /** Marks the box as active (highlighted border) */
  active?: boolean
  /** Applies the inverted color scheme to the box */
  inverted?: boolean
  /** Opens the link in a new tab when `href` is set */
  blank?: boolean
  /** Border radius: `xs`, `sm`, `md`, `lg`, or `full` */
  radius?: Radius | `${Radius}`
  /** Inner padding: `none`, `xxs`, `xs`, `sm`, `md`, `lg`, `xl`, `xxl`, or `xxxl` */
  padding?: Padding | `${Padding}`
}

export type BoxRef = HTMLDivElement
export type BoxNativeRef = View | TouchableOpacity
