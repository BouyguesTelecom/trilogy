import { DividerProps, DividerRef } from '@/components/divider/DividerProps'
import { Icon, IconSize } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * Divider Component
 * Horizontal separator, optionally with a text or an icon in its middle.
 * @param content {string} Text displayed in the middle of the divider; takes precedence over `iconName`
 * @param iconName {IconNameValues | IconName} Icon displayed in the middle of the divider when there is no `content`
 * @param unboxed {boolean} Full-width separator inside another component
 * @param marginless {boolean} Web: removes the divider margin; Native: stretches the divider like `unboxed` (margin kept)
 * @param testId {string} Test id (`data-testid` on Web, default `separator`; `testID` on Native)
 * @param id {string} Custom id attribute. Native: applied as `nativeID` on the separator line(s), not on the root view when `content` or `iconName` is set
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param inverted {boolean} Inverted divider color
 */
const Divider = forwardRef<DividerRef, DividerProps>(
  ({ className, id, unboxed, content, marginless, iconName, inverted, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'divider',
        unboxed && is('unboxed'),
        marginless && is('marginless'),
        className,
        inverted && is('inverted'),
        iconName && has('icon'),
      ),
    )
    const contentClasses = hashClass(styled, clsx('divider-content'))

    return (
      <div ref={ref} id={id} data-testid={testId || 'separator'} className={classes} {...others}>
        <p className={contentClasses}>
          {iconName && !content && <Icon name={iconName} size={IconSize.MEDIUM} />}
          {content && content}
        </p>
      </div>
    )
  },
)
Divider.displayName = ComponentName.Divider
export default Divider
