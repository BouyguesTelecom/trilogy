import { useEffect, useRef, FC, useState } from 'react'
import { View, ViewStyle, Animated } from 'react-native'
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
const Skeleton: FC<SkeletonProps> = ({
  style,
  width = '100%',
  height = 20,
  backgroundColor = '#E1E9EE',
  shimmerColor = '#F7F8F8',
  duration = 1200,
  borderRadius = 4,
  children,
  testID,
}) => {
  const shimmerValue = useRef(new Animated.Value(0)).current
  const [containerWidth, setContainerWidth] = useState(200)

  useEffect(() => {
    const shimmerAnimation = Animated.loop(
      Animated.timing(shimmerValue, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
      { iterations: -1 }
    )

    shimmerAnimation.start()

    return () => shimmerAnimation.stop()
  }, [shimmerValue, duration])

  const translateX = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-containerWidth, containerWidth],
  })

  const opacity = shimmerValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.8, 0.3],
  })

  const containerStyle: ViewStyle = {
    width: children ? undefined : width,
    height: children ? undefined : height,
    backgroundColor,
    borderRadius,
    overflow: 'hidden',
    alignSelf: children ? 'flex-start' : undefined,
    ...style,
  }

  const handleLayout = (event: any) => {
    const { width: layoutWidth } = event.nativeEvent.layout
    setContainerWidth(layoutWidth)
  }

  if (children) {
    return (
      <View style={containerStyle} testID={testID} onLayout={handleLayout}>
        <View style={{ opacity: 0 }}>
          {children}
        </View>

        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              width: containerWidth * 0.7,
              height: '100%',
              backgroundColor: shimmerColor,
              opacity,
              transform: [{ translateX }],
            },
          ]}
        />
      </View>
    )
  }

  return (
    <View style={containerStyle} testID={testID} onLayout={handleLayout}>
      <Animated.View
        style={[
          {
            width: containerWidth * 0.7,
            height: '100%',
            backgroundColor: shimmerColor,
            opacity,
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  )
}

export default Skeleton
