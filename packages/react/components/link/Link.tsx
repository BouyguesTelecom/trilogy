import { Icon, IconSize } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { ElementType, Ref, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { LinkProps, LinkRef } from '@/components/link/LinkProps'

/**
 * Link Component
 * Clickable text link that can open a URL, navigate through a router link or call a handler, with an optional icon.
 * @param children {ReactNode} Link content. Native: only a string child is styled, any other child is rendered as is without icon, accessibility label or extra props.
 * @param to {string} Destination. Web: route given to `routerLink`, not used without it. Native: URL opened with `Linking.openURL` on press.
 * @param iconName {IconName | IconNameValues} Icon displayed after the content. Web: not rendered when `routerLink` and `to` are set.
 * @param inverted {boolean} Inverted link color
 * @param role {AriaRole | Role} Accessibility role. Web: `AriaRole`. Native: `Role`.
 * @param inline {boolean} Declared by the Link interface but not read by Link: no effect.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param accessibilityLabel {string} Accessibility label (`aria-label` on Web)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: only applied when `children` is a string.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param href {string} Link URL. Not used when `routerLink` and `to` are set.
 * @param routerLink {ElementType} Custom router link component, rendered when `to` is also set
 * @param blank {boolean} Opens the link in a new tab (`target="_blank"`)
 * @param small {boolean} Small link
 * @param title {string} Title attribute. Not used when `routerLink` and `to` are set.
 * @param rel {string} Rel attribute
 * @param className {string} Additional CSS classes
 */
const Link = forwardRef<LinkRef, LinkProps>(
  (
    {
      children,
      className,
      id,
      to,
      href,
      onClick,
      accessibilityLabel,
      routerLink,
      iconName,
      inverted,
      blank,
      title,
      testId,
      small,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(styled, clsx('link', iconName && has('icon'), inverted && is('inverted'), small && is('small'), className))

    if (routerLink && to) {
      const RouterLink = (routerLink ? routerLink : 'a') as ElementType

      const RouterLinkTrilogy = (): JSX.Element => {
        return (
          <RouterLink
            data-testid={testId}
            ref={ref}
            id={id}
            aria-label={accessibilityLabel}
            onClick={onClick && onClick}
            className={hashClass(styled, clsx(classes))}
            to={to || ''}
            {...(blank && {
              target: '_blank',
            })}
            {...others}
          >
            {children}
          </RouterLink>
        )
      }

      return <RouterLinkTrilogy />
    }

    const LinkTrilogy = (): JSX.Element => {
      return (
        <a
          data-testid={testId}
          ref={ref as Ref<HTMLAnchorElement>}
          id={id}
          aria-label={accessibilityLabel}
          onClick={onClick && onClick}
          className={classes}
          title={title}
          href={href}
          {...(blank && {
            target: '_blank',
          })}
          {...others}
        >
          {iconName ? (
            <>
              <span>{children}</span>
              <Icon name={iconName} size={IconSize.SMALL} />
            </>
          ) : (
            children
          )}
        </a>
      )
    }

    return <LinkTrilogy />
  },
)

Link.displayName = ComponentName.Link
export default Link
