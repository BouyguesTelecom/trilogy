import { Accessibility } from '@/objects/facets/Accessibility'
import { AlignableProps } from '@/objects/facets/Alignable'
import { Dev } from '@/objects/facets/Dev'
import { Invertable } from '@/objects/facets/Invertable'
import { PriceLevel, PriceLevelValues } from '@/components/price/PriceEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Price Interface
 */
export interface PriceProps extends Invertable, Accessibility, AlignableProps, Dev, CommonProps {
  /** No effect: the content is built from the other props */
  children?: ReactNode
  /** Price amount, negative values are supported */
  amount?: number
  /** Mention displayed after the cents (e.g. "(1)*") */
  mention?: string
  /** Period label displayed after the cents (e.g. "month" renders "/month") */
  period?: string
  /** Hides the cents. Default: false */
  hideCents?: boolean
  /** Size of the price (ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN, from largest to smallest) */
  level?: PriceLevel | PriceLevelValues
  /** Previous price, displayed struck through before the amount */
  oldAmount?: number
  /** Text displayed above the price */
  overline?: string
}

export type PriceRef = HTMLDivElement
export type PriceNativeRef = View
