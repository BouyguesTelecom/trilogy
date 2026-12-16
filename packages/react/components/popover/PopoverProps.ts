import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import {
  PopoverArrowPosition,
  PopoverArrowPositionValues,
  PopoverDirection,
  PopoverDirectionValues,
} from '@/components/popover/PopoverEnum'
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'
import { View } from 'react-native'

/**
 * Popover Interface
 */
export interface PopoverProps {
  /** Popover content */
  children: ReactNode
  /** Side of the popover (BOTTOM|LEFT|RIGHT) */
  direction?: PopoverDirection | PopoverDirectionValues
  /** Shows the popover */
  active?: boolean
  /** Position of the arrow along the popover (START|END) */
  arrowPosition?: PopoverArrowPosition | PopoverArrowPositionValues
  /** Element rendered before the popover content */
  trigger?: ReactNode
}

/**
 * Popover Web Interface
 */
export interface PopoverWebProps extends PopoverProps, Accessibility, Dev, CommonProps {}

export type PopoverRef = HTMLDivElement
export type PopoverNativeRef = View
