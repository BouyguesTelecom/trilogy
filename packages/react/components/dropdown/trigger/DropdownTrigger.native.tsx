import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { DropdownTriggerNativeRef, DropdownTriggerProps } from '@/components/dropdown/trigger/DropdownTriggerProps'

/**
 * DropdownTrigger Component
 * Wrapper that toggles the parent Dropdown when it or its children are clicked.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} The trigger element (Button, etc.)
 * @param onClick {(e?: OnClickEvent) => void} Called after the dropdown is toggled; `e` is the React click event
 * @param testId {string} Test id (`data-testid`)
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const DropdownTrigger = forwardRef<DropdownTriggerNativeRef, DropdownTriggerProps>((props, ref): JSX.Element => {
  return (
    <></>
  )
})

DropdownTrigger.displayName = ComponentName.DropdownTrigger

export default DropdownTrigger
