import { Dev } from '@/objects/facets/Dev'
import { ScrollDirectionEnum, ScrollDirectionEnumValues } from '@/objects/facets/ScrollDirection'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { ScrollView } from 'react-native'
import { ReactNode } from 'react'

/**
 * ScroView Interface
 */
export interface ScrollViewProps extends Dev {
  /** Scrollable content */
  children?: ReactNode
  /** No effect: declared in the props but not read by the Web or Native component */
  className?: string
  /** Footer fixed at the bottom of the scroll view (Native) */
  footer?: ReactNode
  /** Enables the bounce effect when scrolling past the content (Native) */
  bounce?: boolean
  /** Centers the content vertically in the scroll view (Native) */
  centerContent?: boolean
  /** Enables pull-to-refresh (Native) */
  refresh?: boolean
  /** Called when the user triggers a pull-to-refresh; the indicator stops after 2 seconds (Native) */
  onRefresh?: () => void
  /** Color of the refresh indicator (Native) */
  refreshControlColor?: TrilogyColor | TrilogyColorValues
  /** Id set on the root element on Web, used as `testID` of the scroll view on Native */
  id?: string
  /** Scroll direction (VERTICAL|HORIZONTAL) */
  scrollDirection?: ScrollDirectionEnum | ScrollDirectionEnumValues
}

export type ScrollViewRef = HTMLDivElement
export type ScrollViewNativeRef = ScrollView
