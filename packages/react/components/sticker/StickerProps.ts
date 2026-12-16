import { Small } from '@/objects/facets/Small'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { VariantProps } from '@/objects/facets/Variant'
import { CommonProps } from '@/objects/facets/CommonProps'
import { IconName, IconNameValues } from '@/components/icon'
import { View } from 'react-native'

export interface StickerProps extends Small, VariantProps, CommonProps, Accessibility, Dev {
  /** Text displayed in the sticker */
  label: string
  /** Icon displayed before the label */
  iconName?: IconName | IconNameValues
  /** Displays the sticker with an outline instead of a filled background */
  outlined?: boolean
}

export type StickerRef = HTMLParagraphElement
export type StickerNativeRef = View
