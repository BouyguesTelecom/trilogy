import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { JSX, forwardRef } from 'react'
import { AccordionBodyProps, AccordionBodyRef } from '@/components/accordion/item/body/AccordionBodyProps'

/**
 * AccordionBody Component
 * Collapsible content of an AccordionItem.
 * @param children {ReactNode} Body content
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: forwarded to the View
 * @param className {string} Web: additional CSS classes. Native: no effect
 */
const AccordionBody = forwardRef<AccordionBodyRef, AccordionBodyProps>(
  ({ children, className, id, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        className={hashClass(styled, clsx('accordion-body', className))}
        onClick={(e) => {
          e.stopPropagation()
        }}
        {...others}
      >
        {children}
      </div>
    )
  },
)

AccordionBody.displayName = ComponentName.AccordionBody
export default AccordionBody
