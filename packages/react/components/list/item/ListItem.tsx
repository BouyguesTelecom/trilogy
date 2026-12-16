import clsx from 'clsx'
import { forwardRef } from 'react'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getColorClassName, TrilogyColor } from '@/objects/facets/Color'
import { is } from '@/services/classify'
import { Icon, IconSize } from '@/components/icon'
import { ListItemProps, ListItemRef } from '@/components/list/item/ListItemProps'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * ListItem Component
 * Item of a List, with an optional status icon.
 * @param children {ReactNode} Item content. Native: only a string, a number or an element is rendered.
 * @param iconName {IconName | IconNameValues} Icon displayed before the content. Native: replaces the bullet or number.
 * @param status {ListIconStatus | ListIconStatusValues} Status color (SUCCESS|INFO|WARNING|ERROR), applied to the icon. Web: also adds the status class on the item.
 * @param accessibilityLabel {string} Declared by `Accessibility` but not read by ListItem: no effect.
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ListItem = forwardRef<ListItemRef, ListItemProps>(({ className, id, children, iconName, status, testId }, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const classes = clsx('list-item', className, status && is(getColorClassName(TrilogyColor[status])))

  return (
    <li ref={ref} id={id} className={hashClass(styled, clsx(classes))} data-testid={testId}>
      {iconName && (
        <Icon
          className={status && clsx(is(getColorClassName(TrilogyColor[status])))}
          name={iconName}
          size={IconSize.SMALL}
        />
      )}
      <div className={hashClass(styled, clsx('list-item-content'))}>{children}</div>
    </li>
  )
})

ListItem.displayName = ComponentName.ListItem
export default ListItem
