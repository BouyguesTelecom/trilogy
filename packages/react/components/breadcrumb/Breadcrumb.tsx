import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import translation from '@trilogy-ds/locales/lib/breadcrumb'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { BreadcrumbRef, BreadcrumbWebProps } from '@/components/breadcrumb/BreadcrumbProps'

/**
 * Breadcrumb Component
 * Navigation trail made of BreadcrumbItem components.
 * @param children {ReactNode} Breadcrumb items (BreadcrumbItem components). Native: an arrow icon is inserted between items when `children` is an array
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the view
 */
const Breadcrumb = forwardRef<BreadcrumbRef, BreadcrumbWebProps>(
  ({ children, className, id, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    return (
      <nav
        data-testid={testId}
        ref={ref}
        id={id}
        role='navigation'
        className={hashClass(styled, clsx('breadcrumb', className))}
        aria-label={translation.accessibilityLabel}
        {...others}
      >
        <ol>{children}</ol>
      </nav>
    )
  },
)
Breadcrumb.displayName = ComponentName.Breadcrumb
export default Breadcrumb
