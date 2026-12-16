import { forwardRef, useEffect, useRef } from 'react'
import { Animated, ColorValue, Easing, StyleSheet } from 'react-native'
import { Theme } from '@/constants/theme'
import { StepNativeRef, StepProps } from '@/components/stepper/step/StepProps'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Step Component
 * Single step of a Stepper.
 * @param label {string} Label of the step, displayed by the parent Stepper when the step is current; also set as `data-label` on Web
 * @param iconName {IconName | IconNameValues} Icon displayed by the parent Stepper when the step is current
 * @param active {boolean} Marks the step as active
 * @param current {boolean} Marks the step as the current one, displayed in the Stepper header
 * @param done {boolean} Marks the step as done
 * @param error {boolean} Marks the step as in error
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Step = forwardRef<StepNativeRef, StepProps>(
  ({ active, current, done, error, ...others }, ref): JSX.Element => {
    const defaultColor = getColorStyle(TrilogyColor.NEUTRAL)
    const activeColor = getColorStyle(TrilogyColor.MAIN)
    const errorColor = getColorStyle(TrilogyColor.ERROR)
    const backgroundColorAnim = useRef(new Animated.Value(0)).current

    const backgroundColor = backgroundColorAnim.interpolate({
      inputRange: [0, 1, 2],
      outputRange: [defaultColor as string, activeColor as string, errorColor as string],
    })

    useEffect(() => {
      let targetValue
      if (error) {
        targetValue = 2
      } else if (active || current || done) {
        targetValue = 1
      } else {
        targetValue = 0
      }

      Animated.timing(backgroundColorAnim, {
        toValue: targetValue,
        duration: 650,
        useNativeDriver: false,
        easing: Easing.linear,
      }).start()
    }, [active, current, done, error])

    const styles = StyleSheet.create({
      step: {
        flex: 1,
        height: 4,
        marginRight: 8,
        borderRadius: Theme.radius.full,
        backgroundColor: backgroundColor as unknown as ColorValue,
        zIndex: 1,
      },
    })

    return <Animated.View ref={ref} style={styles.step} {...others}></Animated.View>
  },
)

Step.displayName = ComponentName.Step

export default Step
