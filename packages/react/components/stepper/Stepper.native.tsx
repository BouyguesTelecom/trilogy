import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { Text } from '@/components/text'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { ReactElement, forwardRef, useEffect, useMemo, useState } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { StepperNativeRef, StepperProps } from '@/components/stepper/StepperProps'

interface ICurrentStep {
  step: number
  name: string
  iconName?: string | IconName
}

/**
 * Stepper Component
 * Progress indicator showing the current step, its label and icon above a row of Step elements.
 * @param children {ReactNode} Step elements; the one marked `current` (the first by default) drives the displayed step count, label and icon
 * @param id {string} Id set on the root element on Web, on the steps row on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Stepper = forwardRef<StepperNativeRef, StepperProps>(({ children, ...others }, ref): JSX.Element => {
  const [currentStep, setCurrentStep] = useState<ICurrentStep>({
    step: 0,
    name: '',
    iconName: '',
  })

  const styles = memoStyles({
    steppers: {
      flexDirection: 'row',
      flex: 1,
    },
    step: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
      marginBottom: 12,
    },
    hasIcon: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      marginRight: 4,
    },
    counter: {
      marginRight: 10,
    },
  })

  const nbChild = useMemo<number>(() => {
    if (children && Array.isArray(children)) return children.length
    if (children && !Array.isArray(children)) return 1
    return 0
  }, [children])

  useEffect(() => {
    if (children) {
      if (Array.isArray(children)) {
        let haveCurrentStep = false

        children.forEach((child, index) => {
          if (child.props.current) {
            haveCurrentStep = true
            setCurrentStep({
              step: index + 1,
              name: child.props.label,
              iconName: child.props.iconName,
            })
          }
        })

        if (!haveCurrentStep && children.length > 0) {
          setCurrentStep({
            step: 1,
            name: children[0].props.label,
            iconName: children[0].props.iconName,
          })
        }
      } else {
        const child = children as ReactElement
        setCurrentStep({
          step: 1,
          name: child.props.label,
          iconName: child.props.iconName,
        })
      }
    }
  }, [children])

  return (
    <View ref={ref}>
      <Text level={3} typo={[TypographyColor.TEXT_PLACEHOLDER]}>
        Étape {currentStep.step} sur {nbChild}
      </Text>
      <View style={styles.step}>
        <View style={styles.hasIcon}>
          {currentStep.iconName && (
            <Text style={styles.icon}>
              <Icon name={currentStep.iconName as IconName} size={IconSize.SMALL} />
            </Text>
          )}
          <Text level={2} typo={TypographyBold.TEXT_WEIGHT_SEMIBOLD}>
            {currentStep.name}
          </Text>
        </View>
      </View>
      <View style={styles.steppers} {...others}>
        {children}
      </View>
    </View>
  )
})

Stepper.displayName = ComponentName.Stepper

export default Stepper
