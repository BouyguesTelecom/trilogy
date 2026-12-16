import { useEffect, useRef, forwardRef } from 'react'
import { Animated, ViewStyle } from 'react-native'
import { ComponentName } from '@/components/enumsComponentsName'
import { ProgressItemNativeRef, ProgressItemProps } from '@/components/progress/item/ProgressItemProps'

/**
 * ProgressItem Component
 * Segment of a stacked `Progress`.
 * @param children {ReactNode} Content of the segment
 * @param percent {number} Width of the segment in percent (Web: also `aria-valuenow`; Native: animated over one second)
 * @param status {StatusState | StatusStateValues} Status color of the segment (SUCCESS|INFO|WARNING|ERROR). Web: default is the primary color; Native: read by the parent stacked `Progress`, which colors the segment.
 * @param style {Styles} Custom styles. Web: spread on the root element, replacing the computed width style; Native: array of styles applied after the animated width, set by the parent stacked `Progress`.
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param minPercent {number} Minimum value of the progress bar (`aria-valuemin`). Default: 0.
 * @param maxPercent {number} Maximum value of the progress bar (`aria-valuemax`). Default: 100.
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 */
const ProgressItem = forwardRef<ProgressItemNativeRef, ProgressItemProps>(
  ({ children, percent, style, ...others }, ref): JSX.Element => {
    const animation = useRef(new Animated.Value(0)).current
    const styles = style as ViewStyle[]

    useEffect(() => {
      percent &&
        Animated.timing(animation, {
          toValue: percent,
          duration: 1000,
          useNativeDriver: false,
        }).start()
    }, [animation, percent, style])

    const width = animation.interpolate({
      inputRange: [0, 100],
      outputRange: ['0%', '100%'],
      extrapolate: 'clamp',
    })

    return (
      <Animated.View {...others} style={[{ width }, ...styles]} ref={ref}>
        {children}
      </Animated.View>
    )
  },
)

ProgressItem.displayName = ComponentName.ProgressItem
export default ProgressItem
