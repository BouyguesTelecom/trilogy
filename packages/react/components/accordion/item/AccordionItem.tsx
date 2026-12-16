import { AccordionItemProps, AccordionItemRef } from '@/components/accordion/item/AccordionItemProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef, useId } from 'react'

/**
 * AccordionItem Component
 * Collapsible item made of an AccordionHeader and an AccordionBody.
 * @param children {ReactNode | Array<ReactNode>} Item content (AccordionHeader and AccordionBody components)
 * @param disabled {boolean} Prevents opening and click handling, and applies the disabled style
 * @param open {boolean} Open state of the item (Web: `open` attribute of the `<details>`; Native: initial state, kept in sync when it changes)
 * @param onClick {(e: OnClickEvent) => void} Called when the item is clicked or pressed, never when `disabled`
 * @param testId {string} Test id (Web: `data-testid`, takes precedence over `id`; Native: `testID`, used only when `id` is not set)
 * @param id {string} Custom id attribute (Web: `id` of the `<details>`, default is a generated unique id; Native: used as `testID`, takes precedence over `testId`)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const AccordionItem = forwardRef<AccordionItemRef, AccordionItemProps>(
  ({ open, className, children, id = useId(), onClick, disabled, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('accordion-item', className))
    const ariaProps: { 'aria-disabled'?: boolean; tabIndex?: number } = {}

    if (disabled) {
      ariaProps['tabIndex'] = -1
      ariaProps['aria-disabled'] = true
    }

    return (
      <details
        open={open}
        {...ariaProps}
        data-testid={testId || id}
        className={classes}
        ref={ref}
        id={id}
        {...others}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault()
            e.stopPropagation()
          }
          if (onClick && !disabled) {
            onClick(e)
          }
        }}
        onKeyDown={(e) => {
          if (disabled) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
      >
        {children}
      </details>
    )
  },
)

AccordionItem.displayName = ComponentName.AccordionItem
export default AccordionItem
