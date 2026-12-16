import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { BoxItemSize, BoxItemSizeValues } from '@/components/box/item/BoxItemEnum'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

export interface BoxItemProps extends CommonProps, Dev {
  /** Item content */
  children?: ReactNode
  /** Item height in pixels: `16`, `32`, `64` or `96`; `0` falls back to the default `48` */
  size?: BoxItemSize | BoxItemSizeValues
}

export type BoxItemRef = HTMLDivElement
export type BoxItemNativeRef = View
