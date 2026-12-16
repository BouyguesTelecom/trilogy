import { ListProps, ListRef } from '@/components/list/ListProps'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { has } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * List Component
 * Bulleted or numbered list of ListItem components.
 * @param children {ReactNode} List items (ListItem components)
 * @param divider {boolean} Displays a divider between the items
 * @param ordered {boolean} Displays a numbered list (`ol` on Web) instead of a bulleted one (`ul`). Default: false.
 * @param gap {Spacing | `${Spacing}`} Space between items (NONE|XXS|XS|SM|MD|LG|XL|XXL|XXXL values `none|xxs|xs|sm|md|lg|xl|xxl|xxxl`). Native: 0, 4, 8, 12, 16, 24, 32, 48 or 64 px.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the view
 */
const List = forwardRef<ListRef, ListProps>(
  ({ className, id, children, testId, divider, ordered, gap, ...others }, ref) => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('list', divider && has('divider'), gap && `gap-${gap}`, className))
    const Tag = ordered ? 'ol' : 'ul'

    return (
      <Tag ref={ref as any} id={id} data-testid={testId} className={classes} {...others}>
        {children}
      </Tag>
    )
  },
)

List.displayName = ComponentName.List
export default List
