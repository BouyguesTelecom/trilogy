import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { JSX, forwardRef } from 'react'
import { AccordionHeaderProps, AccordionHeaderRef } from '@/components/accordion/item/header/AccordionHeaderProps'

/**
 * AccordionHeader Component
 * Always visible title of an AccordionItem.
 * @param children {ReactNode} Header content
 * @param testId {string} Web: test id set as `data-testid`. Native: not applied
 * @param id {string} Web: custom id attribute. Native: not applied
 * @param className {string} Web: additional CSS classes. Native: not applied
 */
const AccordionHeader = forwardRef<AccordionHeaderRef, AccordionHeaderProps>(
  ({ children, className, id, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <summary
        data-testid={testId}
        ref={ref}
        id={id}
        className={hashClass(styled, clsx('accordion-header', className))}
        role='button'
        {...others}
      >
        {children}
      </summary>
    )
  },
)

AccordionHeader.displayName = ComponentName.AccordionHeader
export default AccordionHeader
