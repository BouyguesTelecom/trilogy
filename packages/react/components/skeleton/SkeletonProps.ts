import { ViewStyle, DimensionValue } from 'react-native'
import { ReactNode } from 'react'

export interface SkeletonProps {
  /** Style merged last on the container, overriding the computed style (Native) */
  style?: ViewStyle
  /** Width of the placeholder. Default: '100%' (Native) */
  width?: DimensionValue
  /** Height of the placeholder. Default: 20 (Native) */
  height?: DimensionValue
  /** Background color of the placeholder. Default: '#E1E9EE' (Native) */
  backgroundColor?: string
  /** Color of the shimmer animation. Default: '#F7F8F8' (Native) */
  shimmerColor?: string
  /** Duration of one shimmer animation loop in milliseconds. Default: 1200 (Native) */
  duration?: number
  /** Border radius of the placeholder. Default: 4 (Native) */
  borderRadius?: number
  /** Content the placeholder wraps and hides; the skeleton then takes the size of the content (Native) */
  children?: ReactNode
  /** Test id set as `testID` on the container (Native) */
  testID?: string
}
