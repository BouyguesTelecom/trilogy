import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getBackgroundClassName } from '@/objects/atoms/Background'
import { has, is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { SectionProps, SectionRef } from '@/components/section/SectionProps'

/**
 * Section Component
 * Manages the main margins of the page and takes up all the available width.
 * @param children {ReactElementsWithNoText} Section content (no raw text)
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the section. Native default: the theme background color
 * @param backgroundSrc {string} Source of the background image
 * @param style {Styles} Inline style merged on the root element; on Web it overrides the `backgroundImage` set by `backgroundSrc`
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param inverted {boolean} Inverts the section colors
 * @param skeleton {boolean} Displays the loading skeleton state
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Section = forwardRef<SectionRef, SectionProps>(
  ({ className, id, skeleton, backgroundColor, backgroundSrc, inverted, testId, ...others }, ref) => {
    const { styled } = useTrilogyContext()

    const _className = hashClass(
      styled,
      clsx(
        'section',
        className,
        backgroundColor && has(getBackgroundClassName(backgroundColor)),
        backgroundSrc && has('background'),
        inverted && is('inverted'),
        skeleton && is('loading'),
      ),
    )

    return (
      <section
        data-testid={testId}
        ref={ref}
        id={id}
        {...(backgroundSrc && {
          style: { backgroundImage: `url(${backgroundSrc})` },
        })}
        className={_className}
        {...others}
      />
    )
  },
)

Section.displayName = ComponentName.Section
export default Section
