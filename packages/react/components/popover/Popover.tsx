import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { PopoverRef, PopoverWebProps } from '@/components/popover/PopoverProps'

/**
 * Popover Component
 * Bubble with an arrow, shown around its content when active.
 * @param children {ReactNode} Popover content
 * @param direction {PopoverDirection | PopoverDirectionValues} Side of the popover (BOTTOM|LEFT|RIGHT). Web: `is-<direction>` class; Native: side of the content where the arrow is drawn, above the content when not set.
 * @param active {boolean} Shows the popover. Web: `is-active` class; Native: draws the arrow, default: false.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param trigger {ReactNode} Element rendered before the popover content
 * @param arrowPosition {PopoverArrowPosition | PopoverArrowPositionValues} Position of the arrow along the popover (START|END)
 * @param accessibilityLabel {string} No effect: forwarded to the `<span>` root, which does not use it
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Popover = forwardRef<PopoverRef, PopoverWebProps>(
  ({ className, id, direction, children, active, arrowPosition, trigger, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'popover',
        direction && is(`popover-${direction}`),
        active && is('popover-active'),
        arrowPosition && is(`arrow-${arrowPosition}`),
        className,
      ),
    )

    return (
      <span ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        {trigger && trigger}
        <span className={hashClass(styled, 'popover-content')}>{children}</span>
      </span>
    )
  },
)

Popover.displayName = ComponentName.Popover
export default Popover
