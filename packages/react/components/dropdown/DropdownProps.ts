import { View } from 'react-native'
import { ReactNode } from 'react'

/**
 * Dropdown Interface
 */
export interface DropdownProps {
  /** Children (DropdownTrigger, DropdownItem and DropdownGroup); without a DropdownTrigger, all children are rendered in the menu and the `dropdown-manual` class is added */
  children?: ReactNode
  /** Initial open state, only read when there is no DropdownTrigger child, `defaultOpen` or `onToggle`; later changes do not update the menu */
  isActive?: boolean
  /** Initial open state of the menu. Default: `false` */
  defaultOpen?: boolean
  /** Called with the new open state each time the menu is toggled, opened or closed from the dropdown context: `(isOpen: boolean) => void`; there is no event */
  onToggle?: (isOpen: boolean) => void
  /** Additional CSS classes */
  className?: string
  /** Test id (`data-testid`) */
  testId?: string
}

export type DropdownRef = HTMLDivElement
export type DropdownNativeRef = View
