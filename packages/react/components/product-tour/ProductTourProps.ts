import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

/**
 * Arrow direction
 */
export enum ArrowDirection {
  UP = 'top',
  BOTTOM = 'bottom',
  LEFT = 'left',
  RIGHT = 'right',
}

/**
 * Arrow direction values
 */
export type ArrowDirectionValues = `${ArrowDirection}`

/**
 * Arrow align
 */
export enum ArrowAlign {
  ONE_FIFTH = 'one-fifth',
  ONE_QUARTER = 'one-quarter',
  ONE_THRID = 'one-thrid',
  TWO_FIFTHS = 'two-fifths',
  THREE_FIFTHS = 'three-fifths',
  TWO_THIRDS = 'two-thirds',
  THREE_QUARTERS = 'three-quarters',
  FOUR_FIFTHS = 'four-fifths',
}

/**
 * Arrow align values
 */
export type ArrowAlignValues = `${ArrowAlign}`

/**
 * Avatar direction
 */
export enum AvatarDirection {
  LEFT = 'left',
  RIGHT = 'right',
}

/**
 * Avatar direction values
 */
export type AvatarDirectionValues = `${AvatarDirection}`

/**
 * Product Tour Interface
 */
export interface ProductTourProps {
  /** Content of the tour step */
  children?: ReactNode
  /** Displays the component. Default: false */
  active?: boolean
  /** Side of the arrow (UP|BOTTOM|LEFT|RIGHT), no arrow when not set */
  arrowDirection?: ArrowDirection | ArrowDirectionValues
  /** Position of the arrow along its side (ONE_FIFTH|ONE_QUARTER|ONE_THRID|TWO_FIFTHS|THREE_FIFTHS|TWO_THIRDS|THREE_QUARTERS|FOUR_FIFTHS) */
  arrowAlign?: ArrowAlign | ArrowAlignValues
  /** Displays a close icon that hides the component on click */
  closeable?: boolean
  /** Source of the avatar image, no avatar when not set */
  avatarSrc?: string
  /** Side of the avatar (LEFT|RIGHT) */
  avatarDirection?: AvatarDirection | AvatarDirectionValues
}

/**
 * Product Tour Web Interface
 */
export interface ProductTourWebProps extends ProductTourProps, CommonProps {}

export type ProductTourRef = HTMLDivElement
export type ProductTourNativeRef = View
