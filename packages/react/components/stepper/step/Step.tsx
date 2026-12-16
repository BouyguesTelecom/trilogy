import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { StepProps, StepRef } from '@/components/stepper/step/StepProps'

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
const Step = forwardRef<StepRef, StepProps>(
  ({ className, id, active, current, done, label, iconName, error, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'stepper-item',
        active && is('active'),
        current && is('current'),
        done && is('done'),
        error && is('error'),
        className,
      ),
    )

    return <div ref={ref} id={id} className={classes} data-label={label} data-testid={testId} {...others} />
  },
)

Step.displayName = ComponentName.Step
export default Step
