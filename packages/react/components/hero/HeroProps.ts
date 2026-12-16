import { BackgroundProps } from '@/objects/atoms/Background'
import { Clickable } from '@/objects/facets/Clickable'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'
import { BackgroundHeight } from '@/components/hero/heroEnum'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Hero Interface
 */
export interface HeroProps extends Clickable, BackgroundProps, CommonProps, Dev {
  /** Hero content */
  children?: ReactNode
  /** Overlapping components (Native: up to two elements rendered over the bottom edge, give each a key). Web: only adds the `is-overlapped` class, the elements are not rendered. */
  overlap?: ReactNode[] | boolean
  /** Hero height (SMALL=100|MEDIUM=150|LARGE=200|HUGE=300), also used to position the overlap (Native only) */
  backgroundHeight?: BackgroundHeight
}

export type HeroRef = HTMLElement
export type HeroNativeRef = View
