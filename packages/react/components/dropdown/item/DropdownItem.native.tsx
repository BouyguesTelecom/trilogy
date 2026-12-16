import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { DropdownItemNativeRef, DropdownItemProps } from '@/components/dropdown/item/DropdownItemProps'

/**
 * DropdownItem Component
 * Selectable menu item of a Dropdown.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param children {ReactNode} Item content
 * @param iconName {IconName | IconNameValues} Icon displayed on the left of the content
 * @param active {boolean} Marks the item as active/selected
 * @param disabled {boolean} Disables the item
 * @param onSelect {() => void} Called without argument on click or Enter/Space key press; not called when the item is disabled
 */
const DropdownItem = forwardRef<DropdownItemNativeRef, DropdownItemProps>((props, ref): JSX.Element => {
  return (
    <></>
  )
})

DropdownItem.displayName = ComponentName.DropdownItem

export default DropdownItem
