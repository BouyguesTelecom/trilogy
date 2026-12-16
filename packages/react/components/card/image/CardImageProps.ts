import { Image } from 'react-native'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { CardImageSize, CardImageSizeValues } from '@/components/card/image/CardImageEnum'

/**
 * Card Image Interface
 */
export interface CardImageProps extends Clickable, CommonProps, Dev {
  /** Image source: URL string, or `require` asset number on Native */
  src: string | number
  /** Image width in a horizontal card: `1`, `2`, `3` or `4` */
  size?: CardImageSize | CardImageSizeValues
  /** Alternative text of the image */
  alt?: string
  /** Resizes the image with `contain` mode instead of `cover` (Native) */
  contain?: boolean
}

export type CardImageRef = HTMLDivElement
export type CardImageNativeRef = Image
