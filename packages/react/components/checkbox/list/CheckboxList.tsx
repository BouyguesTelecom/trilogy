import { ComponentName } from '@/components/enumsComponentsName'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { is } from '@/services/classify'
import { isRequiredChild } from '@/helpers/require'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { CheckboxListRef, CheckboxListWebProps } from '@/components/checkbox/list/CheckboxListProps'
import { Text, TextMarkup } from '@/components/text'
import { TypographyColor } from '@/objects/Typography/TypographyColor'

/**
 * CheckboxList Component
 * Group of Checkbox and Divider elements with an optional group label.
 * @param children {ReactElement<CheckboxProps | DividerProps> | ReactElement<CheckboxProps | DividerProps>[]} Checkbox and Divider elements of the group.
 * @param label {string} Label of the group; a red `*` is added when a child checkbox is required.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the checkboxes (START|CENTER|END).
 * @param verticalDesktop {boolean} Stacks the checkboxes vertically on desktop.
 * @param horizontalMobile {boolean} Lays the checkboxes out horizontally on mobile.
 * @param accessibilityLabelledBy {string} Id of the element that labels the group (`aria-labelledby`).
 * @param id {string} Custom id attribute.
 * @param testId {string} Test id applied as `data-testid`.
 * @param className {string} Additional CSS classes.
 */
const CheckboxList = forwardRef<CheckboxListRef, CheckboxListWebProps>(
  ({ className, id, align, horizontalMobile, verticalDesktop, accessibilityLabelledBy, children, label, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const groupLabelClasses = hashClass(styled, 'group-label')

    return (
      <>
        {label && (
          <p className={groupLabelClasses}>
            {label}
            {isRequiredChild(children) && (
              <Text markup={TextMarkup.SPAN} typo={TypographyColor.TEXT_ERROR}>
                {' '}*
              </Text>
            )}
          </p>
        )}
        <div
          data-testid={testId}
          ref={ref}
          id={id}
          role='group'
          aria-labelledby={accessibilityLabelledBy}
          aria-required={isRequiredChild(children) ? 'true' : undefined}
          className={hashClass(
            styled,
            clsx(
              'checkboxes',
              className,
              align && is(getJustifiedClassName(align)),
              horizontalMobile && is('horizontal-mobile'),
              verticalDesktop && is('vertical-desktop'),
            ),
          )}
          {...others}
        >
          {children}
        </div>
      </>
    )
  },
)

CheckboxList.displayName = ComponentName.CheckboxList
export default CheckboxList
