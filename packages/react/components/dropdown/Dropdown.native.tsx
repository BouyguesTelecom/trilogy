import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { DropdownNativeRef, DropdownProps } from '@/components/dropdown/DropdownProps'

/**
 * Dropdown Component
 * Menu wrapper opened from a DropdownTrigger, grouping DropdownItem and DropdownGroup components.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Children (DropdownTrigger, DropdownItem and DropdownGroup); without a DropdownTrigger, all children are rendered in the menu and the `dropdown-manual` class is added
 * @param isActive {boolean} Initial open state, only read when there is no DropdownTrigger child, `defaultOpen` or `onToggle`; later changes do not update the menu
 * @param defaultOpen {boolean} Initial open state of the menu. Default: `false`
 * @param onToggle {(isOpen: boolean) => void} Called with the new open state each time the menu is toggled, opened or closed from the dropdown context; there is no event
 * @param testId {string} Test id (`data-testid`)
 * @param className {string} Additional CSS classes
 */
const Dropdown = forwardRef<DropdownNativeRef, DropdownProps>((props, ref): JSX.Element => {
  return (
    <></>
  )
})

Dropdown.displayName = ComponentName.Dropdown

export default Dropdown
