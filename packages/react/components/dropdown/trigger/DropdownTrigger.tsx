import { Children, MouseEvent as ReactMouseEvent, ReactElement, cloneElement, forwardRef, isValidElement } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { useDropdownContext } from '@/components/dropdown/context'
import { DropdownTriggerProps, DropdownTriggerRef } from '@/components/dropdown/trigger/DropdownTriggerProps'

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
const DropdownTrigger = forwardRef<DropdownTriggerRef, DropdownTriggerProps>(
  (
    {
      children,
      onClick,
      className,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    let contextState: ReturnType<typeof useDropdownContext> | null = null

    try {
      contextState = useDropdownContext()
    } catch {
      contextState = null
    }

    const classes = hashClass(
      styled,
      clsx(
        'dropdown-trigger',
        className,
      ),
    )

    const handleClick = (event: ReactMouseEvent) => {
      if (contextState) {
        contextState.toggle()
      }
      onClick?.(event as any)
    }

    const enhancedChildren = Children.map(children, (child) => {
      if (isValidElement(child)) {
        if (!child.props.onClick) {
          return cloneElement(child as ReactElement<any>, {
            onClick: (e: ReactMouseEvent) => {
              e.preventDefault()
              e.stopPropagation()
              handleClick(e)
            }
          } as any)
        }
        return cloneElement(child as ReactElement<any>, {
          onClick: (e: ReactMouseEvent) => {
            child.props.onClick?.(e)
            if (!e.defaultPrevented) {
              handleClick(e)
            }
          }
        } as any)
      }
      return child
    })

    return (
      <div
        ref={ref}
        className={classes}
        onClick={handleClick}
        data-testid={testId}
        {...others}
      >
        {enhancedChildren}
      </div>
    )
  },
)

DropdownTrigger.displayName = ComponentName.DropdownTrigger
export default DropdownTrigger

