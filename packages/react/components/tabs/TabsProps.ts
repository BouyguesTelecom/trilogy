import { Accessibility } from '@/objects/facets/Accessibility'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Tabs Interface
 */
export interface TabsProps extends AlignableProps, Clickable, Accessibility, Dev, CommonProps {
  /** Content of the tabs (TabList and TabPanels) */
  children: ReactNode | string
  /** Index of the active tab, updated whenever the prop changes */
  activeIndex?: number
  /** Tabs take the full width */
  fullwidth?: boolean
  /** Applies the inverted color scheme to the tabs */
  inverted?: boolean
  /** Small tabs (Web only) */
  small?: boolean
}

export type TabsRef = HTMLDivElement
export type TabsNativeRef = View
