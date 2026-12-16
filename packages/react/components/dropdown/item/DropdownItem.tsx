import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, RefObject, forwardRef } from 'react'
import { Icon, IconSize } from '@/components/icon'
import { DropdownItemProps, DropdownItemRef } from '@/components/dropdown/item/DropdownItemProps'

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
const DropdownItem = forwardRef<DropdownItemRef, DropdownItemProps>(
  (
    {
      children,
      iconName,
      active,
      disabled,
      onSelect,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'dropdown-item',
        active && is('active'),
        disabled && is('disabled'),
      ),
    )

    const handleClick = (e: ReactMouseEvent) => {
      if (disabled) {
        e.preventDefault()
        return
      }

      if (onSelect) {
        onSelect()
      }
    }

    const handleKeyDown = (e: ReactKeyboardEvent) => {
      if (disabled) return

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        if (onSelect) {
          onSelect()
        }
      }
    }

    return (
      <button
        ref={ref as RefObject<HTMLButtonElement>}
        type='button'
        className={classes}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-disabled={disabled}
        role='menuitem'
        tabIndex={disabled ? -1 : 0}
        {...others}
      >
        {iconName && (
          <Icon name={iconName} size={IconSize.SMALLER} />
        )}
        {children}
      </button>
    )
  },
)

DropdownItem.displayName = ComponentName.DropdownItem
export default DropdownItem
