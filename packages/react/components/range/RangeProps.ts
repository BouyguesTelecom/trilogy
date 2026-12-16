/**
 * range Interface
 */
import { View } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { CommonProps } from '@/objects/facets/CommonProps'

export type InputChangeEventHandlerNative = (event: {
  inputValue: number[] | number
  inputName: string | undefined
}) => void
export type InputChangeEventHandlerWeb = (event: { inputValue: number; inputName: string | undefined }) => void

export interface RangeProps extends Accessibility, Dev, CommonProps {
  /** Minimum value of the range */
  min: number
  /** Maximum value of the range */
  max: number
  /** Label of the range */
  label?: string
  /** Current value in simple mode (Web) */
  value?: number
  /** Current value of the min cursor (Web) */
  valueMin?: number
  /** Current value of the max cursor (Web) */
  valueMax?: number
  /** Unit displayed next to the values */
  unit?: string
  /** Called with `{ inputValue, inputName }` when the min cursor is released (Web) */
  onChangeMin?: InputChangeEventHandlerWeb
  /** Called with `{ inputValue, inputName }` when the max cursor is released, not in simple mode (Web) */
  onChangeMax?: InputChangeEventHandlerWeb
  /** Name of the input, sent as `inputName` in the callbacks (Web) */
  name?: string
  /** Minimum gap kept between the min and max cursors (Web). Default: 0 */
  gap?: number
  /** Called with `{ inputValue, inputName }`: in simple mode on release (Web), on every cursor move (Native) */
  onChange?: InputChangeEventHandlerNative
  /** Displays a single cursor instead of a min/max interval */
  simple?: boolean
}

export interface RangeNativeProps extends Omit<RangeProps, 'value'> {
  /** Initial values array `[min, max]` (`[value]` in simple mode) */
  value?: number[]
}

export type RangeRef = HTMLDivElement
export type RangeNativeRef = View
