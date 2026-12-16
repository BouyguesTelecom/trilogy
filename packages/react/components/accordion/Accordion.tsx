import { AccordionProps, AccordionRef } from '@/components/accordion/AccordionProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'

/**
 * Accordion Component
 * Container that groups AccordionItem components.
 * @param children {ReactNode} Accordion items (AccordionItem components)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`id` of the root `<div>` on Web, `id` of the root `View` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const Accordion = forwardRef<AccordionRef, AccordionProps>(({ id, className, children, testId, ...others }, ref) => {
  const { styled } = useTrilogyContext()
  const classes = hashClass(styled, clsx('accordion', className))

  return (
    <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
      {children}
    </div>
  )
})
Accordion.displayName = ComponentName.Accordion
export default Accordion
