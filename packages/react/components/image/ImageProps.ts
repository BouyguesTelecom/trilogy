import { AlignableProps } from '@/objects/facets/Alignable'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { DimensionValue, type Image } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'

export enum RadiusValues {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
}

export type ImageCache = 'immutable' | 'web' | 'cacheOnly'

export interface ImageProps extends AlignableProps, Clickable, CommonProps, Dev {
  /** Image source: a url, or a `require` number (Native only) */
  src: string | number
  /** Alternative text. Default: empty string */
  alt?: string
  /** Displays the image as a circle */
  circled?: boolean
  /** Image width (number for px, string for %) */
  width?: DimensionValue | number | undefined
  /** Image height (number for px, string for %) */
  height?: DimensionValue | number | undefined
  /** Image border radius size (SMALL|MEDIUM|LARGE), Web only */
  radius?: RadiusValues
  /** Caching strategy for remote images: `immutable`, `web` or `cacheOnly` (Native only) */
  cache?: ImageCache
}

export type ImageRef = HTMLElement
export type ImageNativeRef = Image
