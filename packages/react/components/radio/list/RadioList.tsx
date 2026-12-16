import { ComponentName } from '@/components/enumsComponentsName'
import { Text, TextMarkup } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { isRequiredChild } from '@/helpers/require'
import { getJustifiedClassName } from '@/objects/facets/Justifiable'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { RadioListRef, RadioListWebProps } from '@/components/radio/list/RadioListProps'

/**
 * RadioList Component
 * Groups Radio components (and Dividers) under an optional label.
 * @param children {ReactElement<RadioProps | DividerProps> | ReactElement<RadioProps | DividerProps>[]} Radios (and dividers) of the list; a required marker is added to the label when a child is required
 * @param label {string} Group label shown above the radios
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Alignable | AlignableValues | Align | AlignValues} Aligns the radios (CENTER|START|END, or the deprecated ALIGNED_ values)
 * @param verticalDesktop {boolean} Displays the radios vertically on desktop
 * @param horizontalMobile {boolean} Displays the radios horizontally on mobile
 * @param accessibilityLabelledBy {string} Id of the element labelling the group, set as `aria-labelledby`
 * @param id {string} Id set on the radio group element
 * @param className {string} Additional CSS classes applied on the radio group element
 * @param testId {string} Test id set as `data-testid` on the radio group element
 */
const RadioList = forwardRef<RadioListRef, RadioListWebProps>(
  (
    {
      className,
      id,
      align,
      horizontalMobile,
      verticalDesktop,
      accessibilityLabelledBy,
      children,
      label,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const groupLabelClasses = hashClass(styled, 'group-label')

    return (
      <>
        {label && (
          <p className={groupLabelClasses}>
            {label}
            {isRequiredChild(children) && (
              <Text markup={TextMarkup.SPAN} typo={TypographyColor.TEXT_ERROR}>
                {' '}
                *
              </Text>
            )}
          </p>
        )}
        <div
          data-testid={testId}
          ref={ref}
          id={id}
          role='radiogroup'
          aria-labelledby={accessibilityLabelledBy}
          aria-required={isRequiredChild(children) ? 'true' : undefined}
          className={hashClass(
            styled,
            clsx(
              'radios',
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

RadioList.displayName = ComponentName.RadioList
export default RadioList
