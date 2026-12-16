import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Tabs Item Interface
 */
export interface TabPanelProps extends Dev, CommonProps {
  /** Content of the panel */
  children: ReactNode
  /** Additional CSS classes on the panel (Web only) */
  className?: string
}

export type TabPanelRef = HTMLDivElement
export type TabPanelNativeRef = View
