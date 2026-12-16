import { ComponentName } from '@/components/enumsComponentsName'
import { Link } from '@/components/link'
import { Text, TextMarkup } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { TimelineContentRef, TimelineContentWebProps } from '@/components/timeline/content/TimelineContentProps'

/**
 * Timeline Content Component
 * Heading, text and optional link of a timeline item.
 * @param children {ReactNode} Custom content that replaces heading, content and link
 * @param heading {string} Heading text
 * @param content {string} Text content
 * @param linkLabel {string} Label of the link, shown only with linkTo
 * @param linkTo {string} Link target, shown only with linkLabel
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineContent = forwardRef<TimelineContentRef, TimelineContentWebProps>(
  ({ children, className, id, heading, content, linkLabel, linkTo, testId, ...others }, ref): JSX.Element => {
    const { styled } = useTrilogyContext()
    const classes = hashClass(styled, clsx('timeline-content', className))

    if (children) {
      return (
        <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
          {children}
        </div>
      )
    }

    return (
      <div ref={ref} id={id} className={classes} data-testid={testId} {...others}>
        {heading && <Text markup={TextMarkup.P}>{heading}</Text>}
        {content && (
          <Text className='main-content' markup={TextMarkup.P}>
            {content}
          </Text>
        )}
        {linkTo && linkLabel && <Link href={linkTo}>{linkLabel}</Link>}
      </div>
    )
  },
)

TimelineContent.displayName = ComponentName.TimelineContent
export default TimelineContent
