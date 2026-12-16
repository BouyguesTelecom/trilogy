import type { SpacerSize, SpacerSizeValues } from '@/components/spacer/SpacerEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { View } from 'react-native'
import { Dev } from '@/objects/facets/Dev'

export interface SpacerProps extends CommonProps, Dev {
  /** Size of the space in pixels (ZERO=0|ONE=4|TWO=8|THREE=12|FOUR=16|FIVE=24|SIX=32|SEVEN=40|EIGHT=48|NINE=56|TEN=64) */
  size: SpacerSize | typeof SpacerSizeValues
  /** Applies the space as a left margin instead of a top margin. Default: false */
  horizontal?: boolean
}

export type SpacerRef = HTMLDivElement
export type SpacerNativeRef = View
