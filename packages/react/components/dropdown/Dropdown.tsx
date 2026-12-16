import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { Children, MutableRefObject, ReactNode, forwardRef, isValidElement, useEffect, useRef } from 'react'
import { DropdownProvider, useDropdownContext } from '@/components/dropdown/context'
import { DropdownProps, DropdownRef } from '@/components/dropdown/DropdownProps'
import DropdownTrigger from '@/components/dropdown/trigger/DropdownTrigger'

/**
 * Internal Dropdown Content Component that uses the context
 */
const DropdownContent = forwardRef<DropdownRef, Omit<DropdownProps, 'defaultOpen' | 'onToggle'>>(
  (
    {
      children,
      className,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const dropdownRef = useRef<HTMLDivElement>(null)
    const menuRef = useRef<HTMLDivElement>(null)

    const hasDropdownTrigger = Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === DropdownTrigger
    )

    const { isOpen } = useDropdownContext()

    useEffect(() => {
      if (!isOpen || !dropdownRef.current || !menuRef.current) return

      const dropdown = dropdownRef.current
      const menu = menuRef.current

      const checkPosition = () => {
        const rect = dropdown.getBoundingClientRect()
        const viewportHeight = window.innerHeight
        const spaceBelow = viewportHeight - rect.bottom - 8
        const spaceAbove = rect.top - 8
        const menuHeight = 300

        if (spaceBelow < menuHeight && spaceAbove >= menuHeight) {
          menu.setAttribute('data-position', 'upward')
        } else {
          menu.removeAttribute('data-position')
        }
      }

      requestAnimationFrame(checkPosition)
    }, [isOpen])

    const classes = hashClass(
      styled,
      clsx(
        'dropdown',
        isOpen && is('active'),
        !hasDropdownTrigger && 'dropdown-manual',
        className,
      ),
    )

    const triggerChildren: ReactNode[] = []
    const contentChildren: ReactNode[] = []

    if (hasDropdownTrigger) {
      Children.forEach(children, (child) => {
        if (isValidElement(child) && child.type === DropdownTrigger) {
          triggerChildren.push(child)
        } else {
          contentChildren.push(child)
        }
      })
    }

    return (
      <div
        ref={(node) => {
          if (dropdownRef.current !== node) {
            (dropdownRef as MutableRefObject<HTMLDivElement | null>).current = node
          }
          if (typeof ref === 'function') {
            ref(node)
          } else if (ref) {
            (ref as MutableRefObject<HTMLDivElement | null>).current = node
          }
        }}
        className={classes}
        data-testid={testId}
        {...others}
      >
        {hasDropdownTrigger ? triggerChildren : null}
        <div ref={menuRef} className={hashClass(styled, 'dropdown-menu')}>
          <div className={hashClass(styled, 'dropdown-content')}>
            {hasDropdownTrigger ? contentChildren : children}
          </div>
        </div>
      </div>
    )
  },
)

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
const Dropdown = forwardRef<DropdownRef, DropdownProps>(
  (
    {
      children,
      isActive,
      defaultOpen,
      onToggle,
      className,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const hasDropdownTrigger = Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === DropdownTrigger
    )
    const useTrigger = defaultOpen !== undefined || onToggle !== undefined || hasDropdownTrigger
    const isManualMode = !useTrigger && isActive !== undefined

    const providerDefaultOpen = isManualMode ? isActive : defaultOpen

    return (
      <DropdownProvider defaultOpen={providerDefaultOpen} onToggle={onToggle}>
        <DropdownContent
          ref={ref}
          className={className}
          testId={testId}
          {...others}
        >
          {children}
        </DropdownContent>
      </DropdownProvider>
    )
  },
)

Dropdown.displayName = ComponentName.Dropdown
export default Dropdown
