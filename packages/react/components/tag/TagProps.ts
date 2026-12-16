import { IconName } from '@/components/icon'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { TagVariant, TagVariantValues } from '@/components/tag/TagEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'

/**
 * Tag Interface
 */
export interface TagProps extends Accessibility, Dev, CommonProps {
  /** Text of the tag */
  label: string
  /** Color variant: `SUCCESS`, `INFO`, `ERROR` or `WARNING` */
  variant?: TagVariant | TagVariantValues
  /** Inverted colors */
  inverted?: boolean
  /** Icon displayed before the label */
  iconName?: IconName
  /** Smaller tag */
  small?: boolean
}

export type TagRef = HTMLSpanElement
export type TagNativeRef = View
