import { ComponentName } from '@/components/enumsComponentsName'
import { Link } from '@/components/link'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { ElementType, forwardRef } from 'react'
import { BreadcrumbItemPropsWeb, BreadcrumbItemRef } from '@/components/breadcrumb/item/BreadcrumbItemProps'

/**
 * BreadcrumbItem Component
 * Single step of a Breadcrumb, rendered as a link or as plain text when active.
 * @param children {string} Item text
 * @param active {boolean} Marks the current page (Web: `aria-current="page"` and plain text instead of a link, except with `routerLink`; Native: no underline)
 * @param to {string} Url (Web: passed to `routerLink`, only used together with it; Native: opened with `Linking.openURL` on press)
 * @param onClick {(e?: OnClickEvent) => void} Called when the item is clicked or pressed. On Native it is called after `to` is opened
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label` of the link, not applied when `active` or with `routerLink`)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Url rendered as a native `<a>` link, used when `routerLink` and `to` are not both set
 * @param routerLink {ElementType} Custom router link component, used together with `to`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes (applied to the link)
 */
const BreadcrumbItem = forwardRef<BreadcrumbItemRef, BreadcrumbItemPropsWeb>(
  ({ children, active, id, href, to, routerLink, testId, onClick, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    if (routerLink && to) {
      const RouterLink = (routerLink ? routerLink : 'a') as ElementType
      return (
        <li ref={ref} id={id} data-testid={testId} onClick={onClick} aria-current={active ? 'page' : undefined}>
          <RouterLink className={hashClass(styled, clsx('link'))} to={to} {...others}>
            {children}
          </RouterLink>
        </li>
      )
    }

    return (
      <li ref={ref} id={id} onClick={onClick} aria-current={active ? 'page' : undefined} data-testid={testId}>
        {active ? (
          children
        ) : (
          <Link href={href} {...others}>
            {children}
          </Link>
        )}
      </li>
    )
  },
)
BreadcrumbItem.displayName = ComponentName.BreadcrumbItem
export default BreadcrumbItem
