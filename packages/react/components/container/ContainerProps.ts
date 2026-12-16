import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

export interface ContainerProps extends CommonProps, Dev {
  /** Container child elements */
  children?: ReactNode
  /** @deprecated Use size="sm" instead (same 960px max-width). */
  medium?: boolean
  /** Container max-width (sm|md|lg): 960px, 1120px or 1340px */
  size?: ContainerSizes | `${ContainerSizes}`
}

export type ContainerRef = HTMLDivElement
export type ContainerNativeRef = View

export enum ContainerSizes {
  SM = 'sm',
  MD = 'md',
  LG = 'lg',
}
