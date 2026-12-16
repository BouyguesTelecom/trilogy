import { FC } from 'react'
import { SkeletonProps } from '@/components/skeleton/SkeletonProps'

/**
 * Skeleton Component
 * Loading placeholder with an animated shimmer; the Web component is a stub that renders nothing.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param children {ReactNode} Content the placeholder wraps and hides; the skeleton then takes the size of the content and `width`/`height` are not applied
 * @param width {DimensionValue} Width of the placeholder. Default: '100%'
 * @param height {DimensionValue} Height of the placeholder. Default: 20
 * @param backgroundColor {string} Background color of the placeholder. Default: '#E1E9EE'
 * @param shimmerColor {string} Color of the shimmer animation. Default: '#F7F8F8'
 * @param duration {number} Duration of one shimmer animation loop in milliseconds. Default: 1200
 * @param borderRadius {number} Border radius of the placeholder. Default: 4
 * @param style {ViewStyle} Style merged last on the container, overriding the computed style
 * @param testID {string} Test id set as `testID` on the container
 */
const Skeleton: FC<SkeletonProps> = () => {
  return (
    <></>
  )
}

export default Skeleton
