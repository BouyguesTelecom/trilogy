import { View } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { Stacked } from '@/objects/facets/Stacked'
import { TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { CommonProps } from '@/objects/facets/CommonProps'
import { IconColor, IconColorValues, IconSize, IconSizeValues } from '@/components/icon/IconEnum'
import { IconName, IconNameValues } from '@/components/icon/IconNameEnum'

/**
 * Icon Interface
 */
export interface IconProps extends Stacked, Omit<AlignableProps, 'verticalAlign'>, Clickable, Accessibility, Dev, CommonProps {
  /** Icon name */
  name: IconName | IconNameValues
  /** Icon size (SMALLER|SMALL|MEDIUM|LARGE|HUGE) */
  size?: IconSize | IconSizeValues
  /** Displays the icon on a circular background (`MAIN` unless `backgroundColor` is set) */
  circled?: boolean
  /** Displays the icon in a stretched (skewed) shape */
  stretched?: boolean
  /** Icon color (IconColor value or Trilogy color) */
  color?: IconColor | IconColorValues | TrilogyColorValues | TrilogyColor | string
  /** Background color. Native: only applied when `circled` */
  backgroundColor?: TrilogyColor | TrilogyColorValues
  /** Displays a loading placeholder instead of the icon */
  skeleton?: boolean
}

export type IconRef = HTMLSpanElement
export type IconNativeRef = View
