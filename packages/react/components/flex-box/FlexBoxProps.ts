import { Align } from '@/objects/facets/Alignable'
import { DirectionEnum, DirectionEnumValues } from '@/objects/facets/Direction'
import { Justify } from '@/objects/facets/Justifiable'
import { View } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { GapSize } from '@/components/columns'
import { Dev } from '@/objects/facets/Dev'
import { ReactNode } from 'react'

interface ResponsiveValue<T> {
  mobile?: T
  tablet?: T
  desktop?: T
  widescreen?: T
  fullhd?: T
}

export type FlexBoxSize = ResponsiveValue<GapSize>
export type Direction = ResponsiveValue<DirectionEnum | DirectionEnumValues>
export type AlignProps = ResponsiveValue<Align>
export type JustifyProps = ResponsiveValue<Justify>
export type WrapProps = ResponsiveValue<boolean>

export interface FlexBoxProps extends CommonProps, Dev {
  /** FlexBox child elements */
  children?: ReactNode
  /** Gap between children (GapSize 0-10) or a responsive object */
  gap?: FlexBoxSize | GapSize
  /** Flex direction (`row`, `column`, `row-reverse`, `column-reverse`) or a responsive object */
  direction?: Direction | DirectionEnum | DirectionEnumValues
  /** Cross-axis alignment (`CENTER`, `START`, `END`, `STRETCH`) or a responsive object */
  align?: AlignProps | Align
  /** Main-axis justification (`CENTER`, `START`, `END`, `SPACE_BETWEEN`, `SPACE_AROUND`, `SPACE_EVENLY`) or a responsive object */
  justify?: JustifyProps | Justify
  /** Wraps the children on several lines, or a responsive object (Web only) */
  wrap?: WrapProps | boolean
  /** Lets the children scroll horizontally */
  scrollable?: boolean
  /** Extends the container to the full screen width, ignoring the parent horizontal padding (Native only) */
  fullBleed?: boolean
  /** Makes the container take the full height of its parent */
  fullheight?: boolean
  /** Applies the mobile layout class (Web only) */
  mobile?: boolean
}

export type FlexBoxRef = HTMLDivElement
export type FlexBoxNativeRef = View
