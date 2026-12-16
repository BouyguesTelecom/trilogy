import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { DropdownGroupNativeRef, DropdownGroupProps } from '@/components/dropdown/group/DropdownGroupProps'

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
const DropdownGroup = forwardRef<DropdownGroupNativeRef, DropdownGroupProps>((props, ref): JSX.Element => {
  return (
    <></>
  )
})

DropdownGroup.displayName = ComponentName.DropdownGroup

export default DropdownGroup
