/**
 * Timeline Content Interface
 */
import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

export interface TimelineContentProps extends Dev {
  /** Custom content that replaces heading, content and link */
  children?: ReactNode
  /** Heading text */
  heading?: string
  /** Text content */
  content?: string
  /** Link target, shown only with linkLabel */
  linkTo?: string
  /** Label of the link, shown only with linkTo */
  linkLabel?: string
}

/**
 * Timeline Content Web Interface
 */
export interface TimelineContentWebProps extends TimelineContentProps, CommonProps {}

export type TimelineContentRef = HTMLDivElement
export type TimelineContentNativeRef = View
