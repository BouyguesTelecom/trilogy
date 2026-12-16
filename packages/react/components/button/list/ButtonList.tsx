import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ButtonListDirectionEnum } from '@/components/button/list/ButtonListEnum'
import { ButtonListRef, ButtonListWebProps } from '@/components/button/list/ButtonListProps'

/**
 * ButtonList Component
 * Groups Button (and Divider) components.
 * @param children {ButtonListChildrenTypes | ButtonListChildrenTypes[]} Buttons or dividers of the list
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param direction {ButtonListDirectionEnum | ButtonListDirectionEnumValues} Layout direction (row|column). `column` stacks the buttons vertically
 * @param align {AlignableProps['align']} Horizontal justification of the buttons (START|CENTER|END, or the deprecated ALIGNED_START|ALIGNED_CENTER|ALIGNED_END). Any other value justifies to the start
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ButtonList = forwardRef<ButtonListRef, ButtonListWebProps>(
  ({ className, id, align, direction, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()

    return (
      <div
        data-testid={testId}
        ref={ref}
        id={id}
        className={hashClass(
          styled,
          clsx(
            'buttons',
            className,
            align && is(getJustifiedClassName(align)),
            direction === ButtonListDirectionEnum.COLUMN && is('vertical'),
          ),
        )}
        {...others}
      />
    )
  },
)

ButtonList.displayName = ComponentName.ButtonList
export default ButtonList
