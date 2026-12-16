import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { DropdownGroupProps, DropdownGroupRef } from '@/components/dropdown/group/DropdownGroupProps'

/**
 * DropdownGroup Component
 * Groups DropdownItem components inside a Dropdown, with an optional top separator.
 * @param accessibilityLabel {string} Not read by the component, so it has no effect
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Items of the group
 * @param hideSeparator {boolean} Hides the separator at the top of the group
 * @param testId {string} Test id (`data-testid`)
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const DropdownGroup = forwardRef<DropdownGroupRef, DropdownGroupProps>(
  ({ className, id, children, hideSeparator, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(styled, clsx('dropdown-group', hideSeparator && is('no-separator'), className))

    return (
      <div ref={ref} id={id} className={classes} role='group' data-testid={testId} {...others}>
        {children}
      </div>
    )
  },
)

DropdownGroup.displayName = ComponentName.DropdownGroup
export default DropdownGroup
