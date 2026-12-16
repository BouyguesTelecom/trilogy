import { View } from 'react-native'
import { IconName, IconNameValues } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'

/**
 * Timeline Marker Interface
 */
export interface TimelineMarkerProps extends Accessibility, Dev {
  /** Icon name, for example IconName.CHECK */
  iconName: IconName | IconNameValues
}

/**
 * Timeline Marker Web Interface
 */
export interface TimelineMarkerWebProps extends TimelineMarkerProps, Accessibility, CommonProps {
  /** Additional CSS classes for the icon */
  iconClassname?: string
}

export type TimelineMarkerRef = HTMLDivElement
export type TimelineMarkerNativeRef = View
