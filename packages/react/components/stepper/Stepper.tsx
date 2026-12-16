import { Text } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { Align } from '@/objects/facets/Alignable'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import clsx from 'clsx'
import { forwardRef, useEffect, useMemo, useState } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { FlexBox } from '@/components/flex-box'
import { Icon, IconName } from '@/components/icon'
import { Title } from '@/components/title'
import { StepperProps, StepperRef } from '@/components/stepper/StepperProps'

type CurrentStepType = { label: number | null; step: number; icon: IconName | null }

/**
 * Stepper Component
 * Progress indicator showing the current step, its label and icon above a row of Step elements.
 * @param children {ReactNode} Step elements; the one marked `current` (the first by default) drives the displayed step count, label and icon
 * @param id {string} Id set on the root element on Web, on the steps row on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Stepper = forwardRef<StepperRef, StepperProps>(({ className, id, children, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(styled, clsx('stepper-container', className))
  const [currentStep, setCurrentStep] = useState<CurrentStepType>({ label: null, step: 1, icon: null })
  const classesSteps = hashClass(styled, clsx('stepper-wrapper'))

  const nbChild = useMemo<number>(() => {
    if (children && Array.isArray(children)) return children.length
    if (children && !Array.isArray(children)) return 1
    return 0
  }, [children])

  useEffect(() => {
    if (children) {
      if (Array.isArray(children)) {
        let haveCurrentStep = false
        children.map((child, index) => {
          if (child?.props?.current) {
            haveCurrentStep = true
            setCurrentStep({ step: index + 1, label: child?.props?.label, icon: child?.props?.iconName })
          }
        })
        if (!haveCurrentStep) {
          setCurrentStep({ step: 1, label: children[0]?.props?.label, icon: children[0]?.props?.iconName })
        }
      } else {
        setCurrentStep({ label: null, step: 1, icon: null })
      }
    }
  }, [children])

  return (
    <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
      <Text level={2} typo={[TypographyColor.TEXT_PLACEHOLDER]} className='stepper-steps'>
        Étape {currentStep.step} sur {nbChild}
      </Text>
      <FlexBox align={Align.CENTER} className='stepper-content'>
        {currentStep.icon && <Icon name={currentStep.icon} size='small' />}
        <Title level={5} className='step-label' key={`step-${currentStep.step}-${currentStep.label}`}>
          {currentStep.label}
        </Title>
      </FlexBox>
      <div className={classesSteps}>{children}</div>
    </div>
  )
})

Stepper.displayName = ComponentName.Stepper
export default Stepper
